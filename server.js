var express=require('express')
var app=express();
 
app.set('view engine','ejs');
app.set('views','./views');

app.use(express.json());
app.use(express.urlencoded({  
    extended : true              //encoded
}));

var mongoose=require('mongoose');
mongoose.connect('mongodb://127.0.0.1/persontable');

var per=require('./model/person.js');    //importing from model

app.get('/',function(req,res){            //print
    res.render('index');
});

app.post('/',function(req,res){
    var data=req.body;       //to take content of html body
    var obj=new per({
        Name : data.Name, 
        Age :data.Age 
    }); 
    obj.save(function(err,response){
        if(err)
        {
            res.send('error');
        }
        else
        {
              res.redirect('/list/?msg=success');
        }
    });
});
app.get('/list',function(req,res){
    var msg=req.query.msg
per.find(function(err,response){
    if(err){
        res.send('error');
    }
    else
    {
        res.render('list',{
            'data' : response,'mesg' : msg

        });
    }
});
});

//app.get('/list',function(req,res){
    //res.send("success")
//})

app.get('/edit/:id',function(req,res){
    per.findById(req.params.id,function(err,response){
        if(err){
            res.send('error');
        }
       else {
        res.render('edit',{data : response });
       }

    })
});

app.post('/edit/:id',function(req,res){
    per.findByIdAndUpdate(req.params.id,req.body,function(err,response){
        if(err){
            res.send('error');
        }
        else{
            res.redirect('/list');
        }
    })
});

app.get('/delete/:id',function(req,res){
    per.findByIdAndDelete(req.params.id,function(err,response){
        if(err){
            res.send('error');
        }
        else{
            res.redirect('/list');
        }
    })
});

app.listen(3040);

