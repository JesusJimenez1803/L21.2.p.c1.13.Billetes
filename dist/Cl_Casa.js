export default class Cl_Casa {
    constructor() {
        this.inicial10 = 20;
        this.inicial20 = 10;
        this.inicial50 = 6;
        this.acTotal = 0.00;
        this.acBilletes10 = 0;
        this.acBilletes20 = 0;
        this.acBilletes50 = 0;
        this.cntBilletes100 = 0;
    }
    procesarCliente(c) {
        this.acTotal += c.billete;
        this.acBilletes10 += c.cambio10;
        this.acBilletes20 += c.cambio20;
        this.acBilletes50 += c.cambio50;
        if (c.billete == 100) {
            this.cntBilletes100++;
        }
    }
    montoTotal() {
        return this.acTotal;
    }
    total100() {
        return this.cntBilletes100;
    }
    total10() {
        return this.inicial10 - this.acBilletes10;
    }
    total20() {
        return this.inicial20 - this.acBilletes20;
    }
    total50() {
        return this.inicial50 - this.acBilletes50;
    }
}
