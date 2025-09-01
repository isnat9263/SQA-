class Eleven{
    constructor(carname,model){
        this.name=carname;
        this.model=model;
    }
}
const mycar=new Eleven("Honda",1936);
console.log(mycar.model);

module.exports = new Eleven;