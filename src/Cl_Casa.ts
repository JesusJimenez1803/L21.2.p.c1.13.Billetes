import Cl_Cliente from "./Cl_Cliente.js";

export default class Cl_Casa {
    private inicial10: number = 20;
    private inicial20: number = 10;
    private inicial50: number = 6;
    private acTotal: number = 0.00;
    private acBilletes10: number = 0;
    private acBilletes20: number = 0;
    private acBilletes50: number = 0;
    private cntBilletes100: number = 0;


    procesarCliente(c: Cl_Cliente):void{
        this.acTotal += c.billete;

        this.acBilletes10 += c.cambio10;
        this.acBilletes20 += c.cambio20;
        this.acBilletes50 += c.cambio50;

        if(c.billete == 100){
            this.cntBilletes100++;
        }

    }

    montoTotal():number{
        return this.acTotal;
    }

    total100():number{
        return this.cntBilletes100;
    }

    total10():number{
            return this.inicial10 - this.acBilletes10 ;
    }
    total20():number{
            return this.inicial20 - this.acBilletes20;
    }

    total50():number{
            return this.inicial50 - this.acBilletes50;
    
}
}