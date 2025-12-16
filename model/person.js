var mongoose=require('mongoose');
var personschema= mongoose.Schema({
    Name : String,
    Age :  Number
})
var per=mongoose.model('person',personschema);
module.exports=per;



