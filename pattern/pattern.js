n = 5
for (i = 1; i <= n; i++) {
    line = ""
    for (j = 1; j <= n; j++) {
        line += "  *"
    }
    console.log(line)

}



n = 5
for (i = 1; i <= n; i++) {
    line = ""
    for (j = 1; j <= i; j++) {
        line += " *"
    }
    console.log(line)
}




n = 5
for (i = n; i >= 1; i--) {
    line = ""
    for (j = 1; j <= i; j++) {
        line += " *"
    }
    console.log(line)
}




n = 5
for (i = 1; i <= n; i++) {
    line = ""

        for (j = 1; j <= n-i; j++) {
            line += " "
        }
        for(k=1;k<=i;k++)
           line+=" *"

    console.log(line)
}




n = 5
for (i = 1; i <= n; i++) {
    line = ""

        for (j = 1; j <= n-i; j++) {
            line += " "
        }
        for(k=1;k<=i;k++)
           line+=" *"

    console.log(line)
}
    for (i =n-1; i >= 1; i--) {
    line = ""

        for (j = 1; j <= n-i; j++) {
            line += " "
        }
        for(k=1;k<=i;k++)
           line+=" *"

    console.log(line)
}


