var IMG={
 "Dreams Luxury Orthopaedic &amp; Spring Mattresses": [
  "assets/images/products/orthopaedic-spring-mattress-bed.jpg",
  "assets/images/products/orthopaedic-spring-mattress-cream.jpg",
  "assets/images/products/pillow-top-mattress-white-14-inch.jpg",
  "assets/images/products/orthopaedic-mattress-warranty-poster.jpg"
 ],
 "Dreams Black Mattresses": [
  "assets/images/products/black-mattress.jpg"
 ],
 "Dreams Mattress Toppers": [
  "assets/images/products/mattress-topper.jpg"
 ],
 "Dreams Quality Pillows": [
  "assets/images/products/two-sided-pillows.jpg"
 ],
 "Dreams Cervical, Two-Sided, Memory &amp; Fibre Pillows": [
  "assets/images/products/cervical-pillow.jpg"
 ],
 "Dreams Bedsheets &amp; Pillow Cases": [
  "assets/images/products/bedsheets-pillow-cases.jpg"
 ],
 "Dreams Mosquito Killer Fan": [
  "assets/images/products/mosquito-killer-fan.jpg"
 ],
 "Dreams Mosquito Killer Fans &amp; Lamps": [
  "assets/images/products/mosquito-killer-fans-lamps.jpg"
 ],
 "Dreams Solar Outdoor Flood Lights": [
  "assets/images/products/solar-flood-lights.jpg"
 ],
 "Dreams Extra Power Solar &amp; Solar Industrial Flood Lights": [
  "assets/images/products/solar-industrial-street-lights.jpg",
  "assets/images/products/solar-extra-power-8-12-16-eye.jpg"
 ]
};var MATT2="assets/images/hero-about-white-mattress.jpg";var MATT="assets/images/hero-home-black-mattress.jpg",LOGO="assets/images/logo.png",WA="2348147644630",TEL="+234 814 764 4630",HRS="Mon–Sat, 9am–7pm";
document.getElementById("lg").src=LOGO;document.getElementById("lg2").src=LOGO;
function wa(t){return"https://wa.me/"+WA+"?text="+encodeURIComponent(t)}
function tel(){return"tel:"+TEL.replace(/\s/g,"")}
function cta(t,l){return'<div class="cta"><a class="btn wa" href="'+wa(t)+'">'+(l||"Enquire on WhatsApp")+'</a><a class="btn alt" href="'+tel()+'">Call our sales team</a></div>'}
function band(h,p,t){return'<section class="band"><div class="wrap"><h2>'+h+'</h2><p>'+p+'</p>'+cta(t)+'</div></section>'}
var C=[
["Sleep","Mattresses built for deep, restful sleep",[
["Dreams Luxury Orthopaedic &amp; Spring Mattresses","Foreign orthopaedic and spring combination mattresses with pocket springs for support and durability. Available in 10-inch and 12-inch heights with topper, backed by a 20-year warranty."],
["Dreams Premium Quality Compressed Mattresses","Quality comfort, rolled for easy transport and simple delivery to your home or apartment."],
["Dreams Black Mattresses","A bold, elegant look that suits modern bedrooms and shows wear less."],
["Dreams Anti-Mosquito Mattresses","Designed with mosquito protection in mind, so you can rest easier through Abuja's warm, humid nights."],
["Dreams Mattress Toppers","Waterproof, soft and breathable quilted cover with elastic edges. Easy to wash and reuse, in multiple colours."]]],
["Bedding","Pillows and bedding that finish the bed",[
["Dreams Quality Pillows","Soft, durable pillows that keep their shape night after night."],
["Dreams Cervical, Two-Sided, Memory &amp; Fibre Pillows","Neck-supporting cervical pillows with breathable mesh fabric, plus two-sided memory and micro fibre pillows to match how you sleep."],
["Dreams Bedsheets &amp; Pillow Cases","Smooth, breathable bedding that makes every bed feel like a hotel suite."]]],
["Protection","Mosquito protection for the home",[
["Dreams Mosquito Killer Fan","Attracts and kills mosquitoes while it cools the room. Silent, safe for home and family, and blows for 30 hours plus."],
["Dreams Mosquito Killer Fans &amp; Lamps","Mosquito shock killer fans and lamps for indoor and outdoor use. Silent, safe for home and family, with a 1-year warranty."]]],
["Solar","Solar lighting for homes and compounds",[
["Dreams Solar Outdoor Flood Lights","Bright solar flood lights in 12,000W and 14,000W options, complete with mounting bracket, for gates, gardens and compounds."],
["Dreams Extra Power Solar &amp; Solar Industrial Flood Lights","Extra Power solar lights in 8, 12 and 16-eye models, plus industrial flood lights for estates and streets, with a 5-year warranty."]]],
["Lifestyle","Home luxury and more",[
["Dreams Luxury Chairs","Statement seating that adds comfort and presence to any room."],
["Dreams Wines &amp; Champagnes","Fine wines and champagnes for gifting and celebrations. For buyers aged 18 and over."],
["Dreams Car Leasing Services","Flexible car leasing for individuals and businesses. Ask our team for options and terms."]]]];
var N=0;C.forEach(function(c){N+=c[2].length});
function sw(t,i){var b=t.closest(".card"),m=b.querySelector("img.m");m.src=t.src;m.dataset.i=i;b.querySelectorAll(".th img").forEach(function(e){e.classList.toggle("on",e===t)})}
var GL=[],cur=[0,0];
function lb(g,i){cur=[g,i];var s=GL[g];document.getElementById("lbi").src=s[i];document.getElementById("lbc").textContent=s.length>1?(i+1)+" / "+s.length:"";document.getElementById("lb").classList.add("open")}
function lbn(d){var s=GL[cur[0]];lb(cur[0],(cur[1]+d+s.length)%s.length)}
function lbx(){document.getElementById("lb").classList.remove("open")}
document.addEventListener("keydown",function(e){if(!document.getElementById("lb").classList.contains("open"))return;if(e.key=="Escape")lbx();if(e.key=="ArrowRight")lbn(1);if(e.key=="ArrowLeft")lbn(-1)});
function pcard(x,c){var im=IMG[x[0]],pic='<div class="swatch">'+c+"</div>";if(im){var g=GL.indexOf(im);if(g<0){GL.push(im);g=GL.length-1}pic='<div class="ph"><img class="m" data-i="0" src="'+im[0]+'" alt="'+x[0]+'" title="Click to enlarge" onclick="lb('+g+',+this.dataset.i)"></div>'+(im.length>1?'<div class="th">'+im.map(function(s,i){return'<img src="'+s+'" alt="'+x[0]+' view '+(i+1)+'" onclick="sw(this,'+i+')"'+(i?"":' class="on"')+'>'}).join("")+"</div>":"")}return'<div class="card">'+pic+'<h3>'+x[0]+'</h3><a class="btn wa" href="'+wa("Hello Dreams Mattress, I'd like the price and availability of: "+x[0].replace(/&amp;/g,"&"))+'">Enquire on WhatsApp</a></div>'}
var P={
home:{t:"Luxury Mattress in Abuja | Dreams Mattress",d:"Shop luxury orthopaedic and spring mattresses, pillows, solar lights and more in Abuja. Delivery across Nigeria. Chat on WhatsApp or call.",
h:'<section class="hero"><div class="wrap"><div class="txt"><div class="eyebrow">Luxury sleep, Abuja &amp; nationwide</div><h1>The luxury mattress Abuja sleeps better on.</h1><p>Dreams Mattress brings you premium orthopaedic and spring mattresses, pillows, bedding and elegant home essentials, delivered across Nigeria. Talk to a real person and choose with confidence.</p>'+cta("Hello Dreams Mattress, I'd like to enquire about your mattresses.")+'</div><img class="pic" src="'+MATT+'" alt="Dreams black luxury pillow-top mattress"></div></section>'+
'<section><div class="wrap"><div class="eyebrow">What we sell</div><h2>Everything for restful, comfortable living</h2><div class="grid">'+C.map(function(c){return'<div class="card"><h3>'+c[0]+'</h3><p>'+c[1]+'.</p><a href="#products">See '+c[2].length+' product'+(c[2].length>1?"s":"")+' →</a></div>'}).join("")+'</div>'+cta("Hello, please help me choose the right mattress.","Get a mattress recommendation")+'</div></section>'+
'<section><div class="wrap"><h2>Buy with confidence</h2><div class="grid"><div class="card"><h3>Genuine Dreams quality</h3><p>Every product is supplied directly by Dreams Mattress, so you know exactly what you are getting.</p></div><div class="card"><h3>Clear, fair pricing</h3><p>Prices confirmed on WhatsApp before you pay. No hidden charges.</p></div><div class="card"><h3>Delivery you can plan around</h3><p>Delivery within Abuja and to other states across Nigeria.</p></div><div class="card"><h3>Secure payment</h3><p>Pay by bank transfer to our verified business account. You get a receipt for every order.</p></div></div>'+cta("Hello, I have a question about delivery and payment.")+'</div></section>'+
band("Ready for your best night's sleep?","Message us for photos, sizes, prices and delivery times.","Hello Dreams Mattress, please send me sizes and prices.")},
about:{t:"About Dreams Mattress | Luxury Sleep in Abuja",d:"Dreams Mattress brings premium mattresses, bedding and home luxury to Abuja and Nigeria. Meet the brand and chat with our sales team.",
h:'<section class="hero"><div class="wrap"><div class="txt"><div class="eyebrow">About Dreams Mattress</div><h1>Crowned in comfort. Built for Nigerian homes.</h1><p>Dreams Mattress exists to make luxury sleep reachable. From orthopaedic and spring mattresses to pillows, bedding and thoughtful home extras, we choose products that suit how Nigerians live, from warm Abuja nights to busy family homes.</p>'+cta("Hello, I'd like to know more about Dreams Mattress.")+'</div><img class="pic" src="'+MATT2+'" alt="Dreams white pillow-top orthopaedic mattress"></div></section>'+
'<section><div class="wrap"><h2>What we stand for</h2><div class="grid"><div class="card"><h3>Comfort first</h3><p>Support, softness and durability matter more than any label.</p></div><div class="card"><h3>Made for our climate</h3><p>Mosquito protection, breathable bedding and solar lighting for real Nigerian conditions.</p></div><div class="card"><h3>Honest service</h3><p>Straight answers on price, delivery and availability, with no pressure.</p></div></div>'+cta("Hello, can you tell me about your product quality?","Ask about quality")+'</div></section>'+
'<section><div class="wrap"><h2>Our returns promise</h2><p>If your order arrives damaged or not as described, tell us on delivery and we will make it right. We share full terms before you pay.</p>'+cta("Hello, please share your returns terms.","Ask about returns")+'<div class="todo">Client to confirm: founding story, years in business, quality or warranty details, returns terms.</div></div></section>'+
band("Talk to the Dreams team","Honest advice, no pressure.","Hello Dreams Mattress, I'd like to speak with a sales advisor.")},
products:{t:"Orthopaedic Mattress Abuja & Luxury Home Products",d:"Orthopaedic and spring mattresses, pillows, mosquito killer fans, solar flood lights, chairs and more. Order via WhatsApp in Abuja.",
h:'<section class="hero"><div class="wrap"><div class="txt"><div class="eyebrow">Our products</div><h1>Shop Dreams, '+N+' ways to live better.</h1><p>Browse mattresses, pillows, bedding, mosquito protection, solar lighting and lifestyle products. Tap any item to ask for its price on WhatsApp.</p></div></div></section>'+
C.map(function(c){return'<section><div class="wrap"><div class="eyebrow">'+c[0]+'</div><h2>'+c[1]+'</h2><div class="grid">'+c[2].map(function(x){return pcard(x,c[0])}).join("")+'</div>'+cta("Hello, I'd like help choosing from your "+c[0].toLowerCase()+" range.","Ask our team to help you choose")+'</div></section>'}).join("")+
'<section><div class="wrap"><h2>Questions buyers ask</h2><details><summary>Do you deliver outside Abuja?</summary><p>Yes. We deliver within Abuja and to other states across Nigeria. Confirm timing on WhatsApp.</p></details><details><summary>How do I pay?</summary><p>By bank transfer to our verified business account. We confirm every detail on WhatsApp first.</p></details><details><summary>Which mattress is best for back support?</summary><p>Our orthopaedic mattresses are a popular choice for firm support. Message us and we will recommend the right size and firmness.</p></details><details><summary>Can I order custom sizes or bulk orders?</summary><p>Ask our team on WhatsApp for sizes, bulk and estate or hotel supply options.</p></details><div class="todo">Photos still needed: Compressed Mattresses, Anti-Mosquito Mattresses, Luxury Chairs, Wines &amp; Champagnes, Car Leasing. Client to confirm prices, sizes and warranty wording.</div></div></section>'+
band("Can't see what you need?","Ask us. We will confirm availability fast.","Hello, I'm looking for a specific Dreams product.")},
contact:{t:"Contact Dreams Mattress Abuja | WhatsApp & Call",d:"Chat with Dreams Mattress on WhatsApp or call our Abuja sales team for prices, delivery and availability. Fast, friendly replies.",
h:'<section class="hero"><div class="wrap"><div class="txt"><div class="eyebrow">Contact us</div><h1>Let\'s find your perfect fit.</h1><p>Choose the way that suits you. A Dreams sales advisor will reply personally.</p></div></div></section>'+
'<section><div class="wrap"><div class="grid"><div class="card"><h3>Chat on WhatsApp</h3><p>Fastest for photos, sizes and prices.</p><a class="btn wa" href="'+wa("Hello Dreams Mattress, I would like to make an enquiry.")+'">Enquire on WhatsApp</a></div><div class="card"><h3>Call our sales team</h3><p>'+TEL+'<br>'+HRS+'</p><a class="btn" href="'+tel()+'">Call our sales team</a></div><div class="card"><h3>Visit us in Abuja</h3><p>Suite C19, Efab Mall, Area 11, Garki, Abuja</p><a class="btn alt" href="https://www.google.com/maps/search/?api=1&query=Efab+Mall+Area+11+Garki+Abuja">Get directions</a></div></div><h2>Delivery areas</h2><p style="color:var(--muted)">Abuja (all districts) and delivery across Nigeria. Message us your location for timing and cost.</p>'+cta("Hello, do you deliver to my location?","Check delivery to my area")+'<div class="todo">Client to confirm: working hours, delivery areas and fees.</div></div></section>'}
};
function route(){var k=(location.hash||"#home").slice(1);if(!P[k])k="home";var p=P[k];
document.getElementById("app").innerHTML=p.h;document.title=p.t;
var m=document.querySelector('meta[name=description]');if(m)m.content=p.d;
document.querySelectorAll("#nav a").forEach(function(a){a.classList.toggle("on",a.dataset.p===k)});window.scrollTo(0,0)}
window.addEventListener("hashchange",route);route();
