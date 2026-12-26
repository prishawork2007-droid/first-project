class Car{
    constructor(name,model){
        this.name=name
        this.model=model
    }
  carprofile(){
    console.log(`car name is ${this.name} and model is ${this.model} `)
  }
}
const car1=new Car("bmw","89")
class Student{
    constructor(name,roll){
        this.name=name
        this.roll=roll
    }
    Studentprofile(){
        console.log(`student name is ${this.name} and roll is ${this.roll}`)
    }
}
const Student1=new Student("priya","20")
const student2=new Student("riya","6")