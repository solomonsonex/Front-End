// function is a reusable block of code that performs a specific task 
function myfunction(text){
    console.log(text)
}

// return function - zero output
sum(3,78)
function sum(a=0,b=0){
    return (a+b)
}
sum(12, 90)

// function expressions
areaof_circle  = function(){
console.log('Hello print')
} 

// arrow function 
radius = (daimeter)=>{
  return daimeter * 2
}


// loops - counter, itrator and task repeater 
for(i = 0; i <= 10; i++){
    console.log(i)
}

colors = ['red', 'blue', 'green', 'Pink', 'Purple']
colors[0]
colors[1]
colors[2]

for(i = 0; i < colors.length; i++){
    console.log(colors[i])
    break;
}

for( i of colors){
    console.log(i)
}

// Methods  -  a function inside an objects

car = {
    name:"BWM",
    color:"White",
    car_brake:function(){
        console.log(this.name + " is on break")
    }
}

car.car_brake()
console.log()


name = 'Solomon'
name.toUpperCase()