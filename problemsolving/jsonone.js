const car = [
    {
        name:"BMW",
        variation:{
          color:"Black",
          wheel:6,
          size:"4 seater",
        },
    },
    {
      name:"Honda",
        variation:{
          color:"Black",
          wheel:5,
          size:"4 seater",
        },  
    },
    {
       name:"Hondai",
        variation:{
          color:"White",
          wheel:4,
          size:"7 seater",
          height:"27 meter",
        }, 
        
    },
]
//problem 1:bmw color,wheel print,
//problem 2:color->black car->name,
//problem 3: black index

/*function jsonparse(data){
    for(let i=0 ; i<car.length ; i++){
        if(car[i].name == "Hondai"){
            console.log(data[0].variation.color);
            console.log(data[0].variation.wheel);
        }
    }
}
jsonparse(car);*/

/*function jsonparse(data){
    for(key in data){
        if(data[key].name == "Hondai"){
            console.log(data[key].variation.color);
            console.log(data[key].variation.wheel);
        }
    }
}
jsonparse(car);*/

/*function jsonparse(data){
    for(key in data){
        if(data[key].variation.color == "Black"){
            console.log(data[key].name);
            
        }
    }
}
jsonparse(car);*/

/*function jsonparse(data){
    for(key in data){
        if(data[key].variation.color == "Black"){
            data[key].id = parseInt(key) +1 ;         
        }
        
    }
    console.log(data);
}
jsonparse(car);*/

function jsonparse(data){
    for(key in data){
        if(data[key].variation.hasOwnProperty("height")){
          console.log(data [key].name);  ;         
        }
        
    }
    
}
jsonparse(car);


