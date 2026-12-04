#include <stdio.h>

int main(void) {
    int scores[] = {70, 80, 75};
    int total = 0;
    for (int i = 0; i < 3; i++) {
        total = total + scores[i];
    }
    printf("%.1f\n", total / 3.0);
    return 0;
}
