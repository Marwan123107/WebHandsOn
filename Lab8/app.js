const express=require('express');
const app=express();
app.use(express.json());

let books =[
    {id:1,title:"spiderman",author:"Maroo",year:2020,available:"yes"},
    {id:2,title:"superman",author:"Tarek",year:2020,available:"No"},
    {id:3,title:"Batman",author:"Zizoo",year:2019,available:"yes"},
    {id:4,title:"Avengers",author:"Kimo",year:2021,available:"No"}

]

app.get('/books',(req,res)=>{
    res.end(JSON.stringify(books))
});

app.get('/books/:id',(req,res)=>{
  
    const book=books.find(b=> b.id == parseInt(req.params.id));

    if(book){
        res.end(JSON.stringify(book));
    } else{
        res.status(404).send("Not found");
    }
    
});

app.post('/books',(req,res)=>{

    const {title,author,year}=req.body;
    if(title&&author){
    const newBook={id:books.length+1,title,author,available:"yes"};

    books.push(newBook);
    res.status(200).end(JSON.stringify(newBook));
    }else {res.status(400).sent("NO title or author");}


});

app.delete('/books/:id',(req,res)=>{

    const book = books.find(b=>b.id ==parseInt(req.params.id));
    if(book){
        books = books.filter(b=>b.id !=parseInt(req.params.id));
        res.end(JSON.stringify(book));
    }else{
        res.status(404).send("Not found");
    }


});



app.listen(5000,()=>{

    console.log("server starting...");

})