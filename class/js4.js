// strings Methods 
str = "Hello world" 
console.log(str.toUpperCase()) // converts text to uppercase 
console.log(str.toLowerCase()) // converts text to lowercase 
console.log(str.slice(4)) // returns part of a string 
console.log(str.slice(4, 6)) // parts of a string
console.log(str[4]) // first character 
console.log(str.indexOf('e')) // returns first occurence of a string in a string  
console.log(str.indexOf('@')) // returns -1 if not found   
console.log(str.lastIndexOf('o')) // returns last occurrence 
console.log(str.includes('o')) // returns last occurrence 
email = 'me@u.com'
email_check = email.includes('@') && email.includes('.com')

console.log(email_check ? "Email Okay" : "Invlid email") // returns last occurrence 

console.log(str.replace('world', "Class")) // returns last occurrence 
> 
'hello JS, JS is awasome, i love JS programing'
> text.toLowerCase().replace(/js/g, 'python')
> text.replace(/js/gi, 'python')

name = 'solomon'
name[0].toUpperCase() + name.slice(1)

name.length // number of characters in a string 
`Mr ${name}`


// NUmber Methods  
n1 = 12.677894345353
console.log(n1.toFixed())
console.log(n1.toFixed(3))
console.log(Math.round(12.56666))
console.log(Math.floor(12.56666))
console.log(Math.ceil(12.26666))
console.log(Math.random())

"090" + (Math.floor(Math.random() * 999999999)) 

// generate random password 
function pass_gen(len  = 6){
    letters = 'acdefghijklmnopqrstuvwxyzACDEFGHIJKLMNOPQRSTUVWXYZ1234567890#@!/'
    password = ''
    index = 0;
    for(i=0; i<len; i++){
        index = Math.floor(Math.random() * letters.length)
        password+= letters[index]
    }
    return password
}

// 
Math.PI
Math.cos(3)
Math.tan(3)


//  array methods


list = [] // empty array
list[0] = 'Apple'
list[3] = 'Pineaple'

list.push('Apple', 'Water Melon', 'Banana')
list.unshift('Orange', 'Mango')
list.pop()
list.shift()


// 
list1 = [1,2,3] 
list2 = [4,5,6]
list1+list2 // string
list1.concat(list2) // array

courses = "CSS, JS, PYTHON"
courses_list = courses.split()


text = "JS is awseome i love js programing js is widely used high community and forums and many framework"
text.split(' ').length  // number of words
text.split(' ').slice(0,5) // number first 5 items


