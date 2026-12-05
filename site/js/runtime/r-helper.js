// R 쪽 도우미(webR 안에서 한 번 실행). 학생 코드를 나무로 읽어 줄마다 표시 함수를 끼워 넣고 실행한다.
// - 실행: 표시 함수는 지금 줄만 적는다(오류 줄 번호용).
// - 한 줄씩 보기: 표시 함수가 줄·변수·함수 쌓임·출력 줄 수를 기록한다(Python 추적과 같은 모양).
export const R_HELPER = String.raw`
.cl <- new.env()
local({
  e <- .cl
  short <- function(s, n) if (nchar(s) > n) paste0(substr(s, 1, n - 3), "...") else s
  one <- function(v) {
    if (is.function(v)) return("함수")
    if (length(v) != 1L || is.list(v)) return(short(paste(deparse(v), collapse = " "), 20))
    if (is.na(v)) return("NA")
    if (is.character(v)) return(short(paste0("\"", v, "\""), 20))
    if (is.numeric(v)) return(short(format(v, digits = 7), 20))
    as.character(v)
  }
  kind <- function(x) if (is.logical(x)) "참거짓" else if (is.numeric(x)) "수" else if (is.character(x)) "글자" else "기타"
  val <- function(x) {
    if (is.function(x)) return(list(v = "함수", t = "함수"))
    if (is.null(x)) return(list(v = "NULL", t = "없음"))
    if ((is.atomic(x) && length(x) != 1L) || is.list(x)) {
      n <- length(x)
      it <- vapply(seq_len(min(n, 20L)), function(i) one(x[[i]]), "")
      return(list(v = short(paste0("c(", paste(it, collapse = ", "), ")"), 40), t = "벡터", n = n, items = as.list(it)))
    }
    if (is.atomic(x)) return(list(v = one(x), t = kind(x)))
    list(v = short(paste(deparse(x), collapse = " "), 40), t = "기타")
  }
  vars <- function(env) {
    out <- list()
    for (k in ls(env)) {
      v <- tryCatch(val(get(k, envir = env)), error = function(c) NULL)
      if (!is.null(v)) out[[k]] <- v
    }
    out
  }
  outlen <- function() length(textConnectionValue(e$tc))

  e$rec <- function(line) {
    e$line <- line
    if (!e$tracing) return(invisible(NULL))
    if (e$count >= e$limit) stop("CL_LIMIT", call. = FALSE)
    e$count <- e$count + 1L
    nf <- sys.nframe() - 1L
    st <- list()
    if (nf >= 1L) for (i in seq_len(nf)) {
      f <- sys.function(i)
      if (is.function(f) && identical(environment(f), e$user)) {
        nm <- sys.call(i)[[1L]]
        st[[length(st) + 1L]] <- list(func = if (is.name(nm)) as.character(nm) else "함수", vars = vars(sys.frame(i)))
      }
    }
    if (length(st) > 12L) st <- st[seq.int(length(st) - 11L, length(st))]
    e$steps[[e$count]] <- list(line = as.integer(line), depth = length(st),
      func = if (length(st)) st[[length(st)]]$func else "",
      stack = c(list(list(func = "<module>", vars = vars(e$user))), st), out = outlen())
    invisible(NULL)
  }

  mark <- function(line) as.call(list(as.name(".cl_m"), as.integer(line)))
  is_call <- function(x, f) is.call(x) && identical(x[[1L]], as.name(f))
  # 중괄호 묶음 앞 줄 번호(없으면 기본값)
  line_of <- function(x, dflt) {
    if (is.call(x)) for (i in seq_along(x)) {
      sr <- attr(x[[i]], "srcref")
      if (is_call(x[[i]], "{") && !is.null(sr)) return(sr[[1L]][1L])
    }
    dflt
  }
  # 묶음(몸통): 문장마다 앞에 표시를 끼운다. head: 맨 앞, tail: 맨 끝에 넣을 표시
  block <- function(b, line, head = NULL, tail = NULL) {
    out <- list(as.name("{"))
    if (!is.null(head)) out <- c(out, list(head))
    if (is_call(b, "{")) {
      sr <- attr(b, "srcref")
      if (length(b) >= 2L) for (i in 2:length(b)) {
        l <- if (!is.null(sr) && length(sr) >= i) sr[[i]][1L] else line
        s <- b[[i]]
        if (!is_call(s, "for")) out <- c(out, list(mark(l)))
        out <- c(out, list(stmt(s, l, if (!is.null(sr) && length(sr) >= i) sr[[i]] else NULL)))
      }
    } else {
      if (!is_call(b, "for")) out <- c(out, list(mark(line)))
      out <- c(out, list(stmt(b, line, NULL)))
    }
    if (!is.null(tail)) out <- c(out, list(tail))
    as.call(out)
  }
  # 문장 하나(자기 표시는 부른 쪽이 붙인다)
  stmt <- function(x, line, sr) {
    if (!is.call(x)) return(x)
    end <- if (!is.null(sr)) sr[3L] else line
    if (is_call(x, "for")) {
      e$loops[[length(e$loops) + 1L]] <- list(line = as.integer(line), end = as.integer(end), kind = "for",
        target = as.character(x[[2L]]), iter = if (is.name(x[[3L]])) as.character(x[[3L]]) else "")
      x[[3L]] <- walk(x[[3L]], line)
      x[[4L]] <- block(x[[4L]], line, head = mark(line))
      return(x)
    }
    if (is_call(x, "while")) {
      e$loops[[length(e$loops) + 1L]] <- list(line = as.integer(line), end = as.integer(end), kind = "while", target = "", iter = "")
      x[[3L]] <- block(x[[3L]], line, tail = mark(line))
      return(x)
    }
    if (is_call(x, "repeat")) { x[[2L]] <- block(x[[2L]], line); return(x) }
    if (is_call(x, "if")) {
      x[[2L]] <- walk(x[[2L]], line)
      x[[3L]] <- block(x[[3L]], line_of(x[[3L]], line))
      if (length(x) >= 4L) {
        el <- x[[4L]]
        x[[4L]] <- if (is_call(el, "if")) { l2 <- line_of(el, line); as.call(list(as.name("{"), mark(l2), stmt(el, l2, NULL))) } else block(el, line_of(el, line))
      }
      return(x)
    }
    walk(x, line)
  }
  # 문장 속의 함수 만들기를 찾아 몸통에 표시를 끼운다(다른 곳은 그대로 둔다)
  walk <- function(x, line) {
    if (!is.call(x)) return(x)
    if (is_call(x, "function")) { x[[3L]] <- block(x[[3L]], line_of(x, line)); return(x) }
    if (length(x) >= 2L) for (i in 2:length(x)) if (!is.null(x[[i]]) && is.call(x[[i]])) x[[i]] <- walk(x[[i]], line)
    x
  }

  perr <- function(msg, code) {
    m <- regmatches(msg, regexec("^<text>:([0-9]+):([0-9]+): ([^\n]*)", msg))[[1L]]
    if (!length(m)) return(paste0("Error: ", msg))
    l <- as.integer(m[2L]); col <- as.integer(m[3L])
    ls <- strsplit(code, "\n", fixed = TRUE)[[1L]]
    ind <- if (l <= length(ls)) nchar(ls[l]) - nchar(sub("^[ \t]+", "", ls[l])) else 0L
    paste0("line ", l, " col ", max(0L, col - 1L - ind), ": Error: ", m[4L])
  }
  rerr <- function(c) {
    cl <- conditionCall(c)
    d <- if (is.null(cl)) "" else paste(deparse(cl), collapse = " ")
    head <- if (!nzchar(d) || grepl(".cl_", d, fixed = TRUE) || grepl("^(eval|withVisible)\\(", d) || nchar(d) > 60) "Error: " else paste0("Error in ", d, " : ")
    paste0("line ", e$line, ": ", head, conditionMessage(c))
  }

  e$go <- function(code, stdin, mode) {
    stdin <- as.character(stdin)
    e$tracing <- identical(mode, "trace"); e$limit <- 1000L
    e$count <- 0L; e$steps <- list(); e$loops <- list(); e$line <- 0L
    io <- new.env(parent = globalenv())
    pos <- 0L
    io$readline <- function(prompt = "") {
      cat(prompt); pos <<- pos + 1L
      if (pos > length(stdin)) stop("no more input for readline()", call. = FALSE)
      stdin[[pos]]
    }
    io$.cl_m <- e$rec
    user <- new.env(parent = io); e$user <- user
    while (sink.number() > 0L) sink()
    e$tc <- textConnection(NULL, "w")
    sink(e$tc)
    err <- ""; trunc <- FALSE
    exprs <- tryCatch(parse(text = code, keep.source = TRUE), error = function(c) c)
    if (inherits(exprs, "error")) err <- perr(conditionMessage(exprs), code)
    else {
      sr <- attr(exprs, "srcref")
      for (i in seq_along(exprs)) {
        x <- exprs[[i]]; l <- sr[[i]][1L]
        res <- tryCatch({
          if (!is_call(x, "for")) e$rec(l)
          y <- stmt(x, l, sr[[i]])
          r <- withVisible(eval(y, user))
          if (r$visible) print(r$value)
          NULL
        }, error = function(c) c)
        if (!is.null(res)) {
          if (identical(conditionMessage(res), "CL_LIMIT")) trunc <- TRUE else err <- rerr(res)
          break
        }
      }
    }
    if (e$tracing && !trunc && !nzchar(err)) e$steps[[e$count + 1L]] <- list(line = 0L, depth = 0L, func = "",
      stack = list(list(func = "<module>", vars = vars(user))), out = outlen())
    cat("\n")
    sink()
    lines <- textConnectionValue(e$tc); close(e$tc)
    if (length(lines) && lines[length(lines)] == "") lines <- lines[-length(lines)]
    list(stdout = paste(lines, collapse = "\n"), nlines = length(lines), error = err, truncated = trunc,
         steps = e$steps, loops = e$loops)
  }
})
`;
