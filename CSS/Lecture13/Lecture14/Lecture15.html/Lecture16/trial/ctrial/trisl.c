// Online C compiler to run C program online
#include <stdio.h>

int main() { 
    int a,b,c,d,f;
    // Write C code here
    printf("Enter1 for square or enter2 for circle");
    scanf("%d", &a);
    switch(a){
    case1:
    {
    printf("enter the side of square");
    scanf("%d",&b);
    c=b*b;
    printf("the area of square is %d",c);
    break;
    }
    
    case2: 
    {
        printf("enter the radius of circle");
        scanf("%d", &d);
        f=3.14*d*d;
        printf("the area of circle is %d",f);
        break;
    }}
    default:
    printf("invalid input");

    return 0;
}