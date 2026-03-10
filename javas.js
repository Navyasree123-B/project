function add(studentmarks,studenttotalmarks){
    totalmarks=(studentmarks/studenttotalmarks)*100;
    if(totalmarks>=90){
        grade='A';
    }
    else if(totalmarks>=80){
        grade='B';
    }
    else if(totalmarks>=70){
        grade='C';
    }
    else if(totalmarks>=60){
        grade='D';
    }
    else{
        grade='F';
    }
    console.log(grade);

}
add(96,100);
add(67,100);