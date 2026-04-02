const obj = {
    fname : "Akash",
     lname : "Sinha"
}
const arr = ["Akash", "Sinha", "Bhopal", 19]
// obj.age = "19"  
// obj['age'] = 19

Object.seal(arr)
obj.arr = [4]
obj.arr = [3]
console.log(arr) 

