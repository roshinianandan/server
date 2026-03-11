//Mongoose load from Library
const mongoose = require("mongoose");

//Let's connect to mongodb
mongoose.connect("mongodb://127.0.0.1:27017/testdb")
.then(async() => {
    const Person = mongoose.model(
        "Person",
        {name: String, age: Number},
        "person"
    );

    //Insert 
    await Person.create({name: "Rosh", age: 20});
    await Person.create({name: "Anandan", age: 42});
    await Person.create({name: "Divya", age: 36});
    await Person.create({name: "Iyyappa", age: 16});
    console.log("Persons Inserted Successfully.");

    //Read
    // const allpeople = await Person.find();
    // console.log("All People: ",allpeople);

    //Update
    // await Person.updateOne({name:"Rosh"},{age:32});
    // console.log("Rosh Age updated");

    //Delete
    // await Person.deleteOne({name:"Rosh"});
    // console.log("Rosh Deleted Successfully");

    //Sort
    const youngest = await Person.findOne().sort({age: 1});
    const eldest = await Person.findOne().sort({age: -1});
    console.log("Youngest: ",youngest);
    console.log("Eldest: ",eldest);

})
.catch(err => console.error(err));