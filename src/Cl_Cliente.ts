export default class Cl_Cliente {
    private _nombre: string = "";
    private _billete: number = 0;
    private _cambio10: number = 0;
    private _cambio20: number = 0;
    private _cambio50: number = 0;
    constructor(n: string, b: number, c10: number, c20: number, c50: number){
        this.nombre = n;
        this.billete = b;
        this.cambio10 = c10;
        this.cambio20 = c20;
        this.cambio50 = c50;
    }
    set nombre(n){
        this._nombre = n;
    }
    get nombre(){
        return this._nombre;
    }
    set billete(b){
        this._billete = +b;
    }
    get billete(){
        return this._billete;
    }
    set cambio10(c10){
        this._cambio10 = +c10;
    }
    get cambio10(){
        return this._cambio10;
    }
    set cambio20(c20){
        this._cambio20 = +c20;
    }
    get cambio20(){
        return this._cambio20;
    }
    set cambio50(c50){
        this._cambio50 = +c50;
    }
    get cambio50(){
        return this._cambio50;
    }

    billetesLlevados():number{
        return this.cambio10 + this.cambio20 + this.cambio50;
    }

}