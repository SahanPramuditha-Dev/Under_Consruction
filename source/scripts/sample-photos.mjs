// Cuts the photos of the sample websites into src/samples/. They come from Pexels, whose licence allows commercial websites without a credit:
// https://www.pexels.com/license/ . The number in each file name is the photo's number there (www.pexels.com/photo/<number>/).
// Usage: node scripts/sample-photos.mjs <folder with the downloaded photos>
import sharp from 'sharp';

const J={ // name: [file, w, h, position, crop?]
'cafe-room':['cafe-7688357',900,1240,'south'],'cafe-table':['cafe-35160887',1440,720,'center'],'cafe-latte':['cafe-39987492',760,900,'center'],'cafe-bakes':['cafe-38579053',760,900,'south'],'cafe-plate':['cafe-5591662',760,900,'south'],
'salon-chair':['salon-10317450',1000,1300,'south'],'salon-cut':['salon-6487882',800,1000,'south'],'salon-hair':['salon-10224831',1440,700,'center'],'salon-comb':['salon-3356170',900,900,'east'],
'clothes-model':['clothes-19456445',900,1100,'center'],'clothes-dress':['clothes-20569978',640,820,'east'],'clothes-shirt':['clothes-19189082',640,820,'south'],'clothes-suit':['clothes-18031037',640,820,'center'],'clothes-linen':['clothes-6461477',640,820,'center'],'clothes-wide':['clothes-8483487',1440,720,'center'],
'guests-pool':['guests-4870581',1600,1000,'center'],'guests-canopy':['guests-29000313',900,640,'center'],'guests-white':['guests-4063401',900,640,'center'],'guests-wood':['guests-14025909',900,640,'center'],'guests-palms':['guests-1005417',700,900,'south'],'guests-tea':['guests-30725265',700,900,'south'],'guests-sea':['guests-11496553',700,900,'south'],'guests-water':['guests-24613565',800,900,'center'],
'repair-bench':['repair-31862950',1600,1060,'center'],'repair-screw':['repair-6755075',900,640,'center'],'repair-board':['repair-7639374',900,640,'center'],'repair-scope':['repair-6755092',900,640,'center'],'repair-laptop':['repair-34514242',900,640,'center'],
'shop-stones':['shop-6204267',1600,1060,'center'],'shop-shelf':['shop-6611184',1200,900,'center'],
};
// Products are cut close, so each one fills its frame
const C={'shop-mug':['shop-6800937',.12,.42,.88],'shop-vase':['shop-7663201',.18,.42,.66],'shop-jug':['shop-9837080',.03,.02,.52],'shop-candle':['shop-6794582',.18,.3,.82],'shop-stem':['shop-7185748',.0,.25,1],'shop-bowls':['shop-6611419',.34,.18,.6]};
const S=`${process.argv[2]}/`,O='src/samples/';let sum=0;
const put=async(im,n,q)=>{const r=await im.toColourspace('srgb').webp({quality:q,effort:5}).toFile(O+n+'.webp');sum+=r.size};
await Promise.all([...Object.entries(J).map(async([n,[f,w,h,p]])=>put(sharp(S+f+'.jpg').rotate().resize(w,h,{fit:'cover',position:p}),n,w>1100?64:68)),
...Object.entries(C).map(async([n,[f,x,y,w]])=>{const im=sharp(S+f+'.jpg');const m=await im.metadata();const W=Math.round(w*m.width);const H=Math.min(Math.round(W*1.15),m.height-Math.round(y*m.height));return put(im.extract({left:Math.round(x*m.width),top:Math.round(y*m.height),width:Math.min(W,m.width-Math.round(x*m.width)),height:H}).resize(640,736,{fit:'cover'}),n,72)})]);
const rack=sharp(S+'clothes-8483478.jpg');const m=await rack.metadata();await put(rack.extract({left:0,top:Math.round(m.height*.1),width:m.width,height:Math.round(m.width*1.18)}).resize(1000,1180),'clothes-rack',70);
console.log(sum/1e6);
