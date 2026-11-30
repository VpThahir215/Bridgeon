const http =require('http')
let user=[]
const server=http.createServer((req,res)=>{
    console.log(req.url);
    console.log(req.method);
   
    if(req.url==='/user' && req.method==='GET'){
        res.writeHead(200,{
            'content-type':'application/json'
        })
        res.end(JSON.stringify(user))
    }
    else if (req.url ==='/user' && req.method==='POST'){
        let body="";
        req.on('data',(chunk)=>{
            body +=chunk.toString()
        })
        req.on('end',()=>{
            const newUser =JSON.parse(body)
            user.push(newUser)
            res.writeHead(201,{
                'content-type':'application/json'
            })
            res.end(JSON.stringify({
                massege:'User added successfully',
                user:newUser
                
            }))
        })
    }
    else{
        res.writeHead(404)
        res.end('Route note found')
    }
    
})
server.listen(3000,()=>{
    console.log("server running on port 3000");
    
})