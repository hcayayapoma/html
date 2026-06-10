print("serie de fibonaci")
a=-1
b=1
c=0
n=int(input("ingrese hasta donde sera el fibonaci"))
for i in range(0,n+1):
    c=a+b
    a=b
    b=c
    print(c)