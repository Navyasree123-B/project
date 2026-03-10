let temp;
temp=25;
let coolingtemp;
let heatingtemp;
if(temp>35){
    coolingtemp=temp-35;
    console.log("that room convert into cooling");
}
else{
    heatingtemp=35-temp;
    console.log("Its covert into heating mode");
}
console.log(temp);
console.log(coolingtemp);
console.log(heatingtemp);