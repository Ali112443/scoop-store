export interface CartStorage { getItem(key:string):string|null; setItem(key:string,value:string):void }

export class CartService {
  private readonly key='scoop.cart';
  private itemsValue:number[];
  constructor(private readonly storage:CartStorage){this.itemsValue=this.read();}
  items():number[]{return [...this.itemsValue];}
  quantity(id:number):number{return this.itemsValue.filter(x=>x===id).length;}
  add(id:number):void{this.setQuantity(id,Math.min(10,this.quantity(id)+1));}
  setQuantity(id:number,quantity:number):void{const count=Math.max(1,Math.min(10,Math.trunc(quantity)));this.itemsValue=this.itemsValue.filter(x=>x!==id);for(let n=0;n<count;n++)this.itemsValue.push(id);this.persist();}
  remove(id:number):void{this.itemsValue=this.itemsValue.filter(x=>x!==id);this.persist();}
  private read():number[]{try{const parsed:unknown=JSON.parse(this.storage.getItem(this.key)??'[]');return Array.isArray(parsed)?parsed.filter((x):x is number=>Number.isInteger(x)&&x>0):[];}catch{return [];}}
  private persist():void{this.storage.setItem(this.key,JSON.stringify(this.itemsValue));}
}

export function formatPrice(price:number|null,askPrice='Ask price'):string{return price===null?askPrice:`EGP ${new Intl.NumberFormat('en-EG',{maximumFractionDigits:0}).format(price)}`;}
export function sortPrice<T extends {price:number|null}>(products:readonly T[]):T[]{return [...products].sort((a,b)=>a.price===null?b.price===null?0:1:b.price===null?-1:a.price-b.price);}
