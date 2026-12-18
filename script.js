
var WHATS = "5542999999999";
var TAXA = 7.90, FRETE_GRATIS = 90;

var MENU = [
  {id:"salmao-abacate", nome:"Salmão com Abacate", cat:"rolls", preco:34.90, pecas:"8 peças", img:"dentro-do-roll.jpg",
   desc:"Uramaki de salmão fresco e abacate cremoso, gergelim preto e molho da casa levemente picante.", tag:"Mais pedido", spice:"Picância leve"},
  {id:"maki-atum", nome:"Maki de Atum", cat:"rolls", preco:29.90, pecas:"8 peças", img:"maki-atum.jpg",
   desc:"Clássico e direto: atum selecionado, arroz temperado e nori crocante. O corte limpo que nunca erra.", tag:"Clássico"},
  {id:"nigiri-salmao", nome:"Nigiri de Salmão", cat:"nigiri", preco:24.90, pecas:"4 peças", img:"nigiri.webp",
   desc:"Fatias generosas de salmão sobre arroz moldado à mão, com um toque de wasabi entre o peixe e o arroz.", tag:"Do chef", tagGold:true},
  {id:"sashimi-salmao", nome:"Sashimi de Salmão", cat:"nigiri", preco:42.90, pecas:"10 fatias", img:"sashimi.webp",
   desc:"Só o peixe, sem distração: fatias grossas de salmão do dia, cortadas no fio da lâmina.", tag:"Peixe do dia"},
  {id:"hot-roll", nome:"Hot Roll Crocante", cat:"quentes", preco:36.90, pecas:"10 peças", img:"hot-roll.jpg",
   desc:"Empanado e frito na hora, recheio de salmão e cream cheese, molho tarê e cebolinha por cima.", tag:"Crocante"},
  {id:"temaki-salmao", nome:"Temaki de Salmão", cat:"rolls", preco:27.90, pecas:"1 cone", img:"temaki.webp",
   desc:"Cone de nori crocante recheado com salmão em cubos, cebolinha e cream cheese. Coma com a mão, como manda o ritual.", tag:""},
  {id:"california", nome:"Uramaki Califórnia", cat:"rolls", preco:31.90, pecas:"8 peças", img:"california.jpg",
   desc:"Kani, manga, pepino e abacate com gergelim. Fresco, colorido e perfeito pra quem está começando.", tag:""},
  {id:"gyoza", nome:"Gyoza da Casa", cat:"entradas", preco:22.90, pecas:"6 unidades", img:"gyoza.webp",
   desc:"Pastelzinho japonês selado na chapa, recheio suculento e molho ponzu da casa para mergulhar.", tag:""},
  {id:"missoshiro", nome:"Missoshiro", cat:"entradas", preco:14.90, pecas:"1 tigela", img:"missoshiro.jpg",
   desc:"Caldo de missô com tofu, cebolinha e alga wakame. O aquecimento antes da batalha.", tag:""}
];

var COMBOS = [
  {id:"combo-lamina", nome:"Combo Lâmina", preco:79.90, antigo:94.90, img:"combinado.jpg", serve:"Serve 2 pessoas",
   desc:"O favorito da casa para dividir a dois — ou atacar sozinho sem julgamento.",
   itens:["8 uramaki salmão com abacate","8 maki de atum","4 nigiri de salmão","6 fatias de sashimi"]},
  {id:"combo-dojo", nome:"Combo Dojo", preco:149.90, antigo:178.90, img:"sashimi.webp", serve:"Serve 3–4 pessoas",
   desc:"A tábua completa do dojo: um pouco de tudo que a lâmina sabe fazer.",
   itens:["16 rolls variados","8 nigiri (salmão e atum)","12 fatias de sashimi","10 hot roll crocante","2 missoshiros"]},
  {id:"combo-solo", nome:"Combo Ninja Solo", preco:49.90, antigo:59.80, img:"temaki.webp", serve:"Serve 1 pessoa",
   desc:"Missão individual: rápido, preciso e sem testemunhas.",
   itens:["1 temaki de salmão","4 nigiri de salmão","1 missoshiro"]}
];

var ALL = {};
MENU.concat(COMBOS).forEach(function(i){ ALL[i.id] = i; });
var cart = {};           // id -> qtd
var modo = "entrega";    // entrega | retirada

function brl(v){ return v.toLocaleString("pt-BR",{style:"currency",currency:"BRL"}); }
function $(s){ return document.querySelector(s); }

/* ---------- marquee ---------- */
(function(){
  var words = ["SALMÃO DO DIA","ATUM SELECIONADO","NUNCA COMUM","CORTE PRECISO","FEITO NA HORA","忍者寿司"];
  var seq = words.map(function(w){ return "<span>"+w+" ✦</span>"; }).join("");
  $("#marqueeTrack").innerHTML = seq + seq;
})();

/* ---------- cardápio ---------- */
function renderMenu(filtro){
  var grid = $("#menuGrid");
  grid.innerHTML = MENU.filter(function(i){ return filtro==="todos" || i.cat===filtro; }).map(function(i){
    return '<article class="card">'
      + '<div class="ph"><img src="'+i.img+'" alt="'+i.nome+'" loading="lazy">'
      + (i.tag ? '<span class="tag'+(i.tagGold?" gold":"")+'">'+i.tag+'</span>' : '')
      + '<span class="pieces">'+i.pecas+'</span></div>'
      + '<div class="card-body"><h3>'+i.nome+'</h3><p>'+i.desc+'</p>'
      + (i.spice ? '<span class="spice">▲ '+i.spice+'</span>' : '')
      + '<div class="card-foot"><div class="price"><small>a partir de</small>'+brl(i.preco)+'</div>'
      + '<button class="add-btn" data-add="'+i.id+'">Adicionar +</button></div></div></article>';
  }).join("");
}
renderMenu("todos");

$("#filters").addEventListener("click", function(e){
  var btn = e.target.closest(".filter"); if(!btn) return;
  document.querySelectorAll(".filter").forEach(function(b){ b.classList.remove("active"); });
  btn.classList.add("active");
  renderMenu(btn.dataset.filter);
});

/* ---------- combos ---------- */
$("#comboGrid").innerHTML = COMBOS.map(function(c){
  var pct = Math.round((1 - c.preco/c.antigo) * 100);
  return '<article class="combo"><img src="'+c.img+'" alt="'+c.nome+'" loading="lazy">'
    + '<div class="combo-txt"><span class="save">Economize '+pct+'%</span>'
    + '<h3>'+c.nome+'</h3><p>'+c.desc+'</p><ul>'
    + c.itens.map(function(x){ return "<li>"+x+"</li>"; }).join("")
    + '</ul><div class="combo-foot"><div class="price"><span class="old">'+brl(c.antigo)+'</span>'+brl(c.preco)
    + '<small>'+c.serve+'</small></div>'
    + '<button class="add-btn" data-add="'+c.id+'">Adicionar +</button></div></div></article>';
}).join("");

/* ---------- carrinho ---------- */
var toastTimer;
function toast(msg){
  var t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ t.classList.remove("show"); }, 2400);
}

function cartTotals(){
  var sub = 0, qtd = 0;
  Object.keys(cart).forEach(function(id){ sub += ALL[id].preco * cart[id]; qtd += cart[id]; });
  var taxa = (modo === "entrega" && sub > 0 && sub < FRETE_GRATIS) ? TAXA : 0;
  return { sub:sub, qtd:qtd, taxa:taxa, total:sub + taxa };
}

function renderCart(){
  var box = $("#cartItems");
  var ids = Object.keys(cart);
  if(!ids.length){
    box.innerHTML = '<div class="cart-empty"><span class="big">忍</span>Seu pedido ainda está vazio.<br>Escolha um favorito no cardápio para começar.</div>';
  } else {
    box.innerHTML = ids.map(function(id){
      var i = ALL[id];
      return '<div class="cart-item"><img src="'+i.img+'" alt="">'
        + '<div class="ci-info"><h4>'+i.nome+'</h4><span class="ci-price">'+brl(i.preco * cart[id])+'</span></div>'
        + '<div class="qty"><button data-dec="'+id+'" aria-label="Diminuir '+i.nome+'">−</button>'
        + '<b>'+cart[id]+'</b>'
        + '<button data-inc="'+id+'" aria-label="Aumentar '+i.nome+'">+</button></div></div>';
    }).join("");
  }
  var t = cartTotals();
  $("#cartCount").textContent = t.qtd;
  $("#tSub").textContent = brl(t.sub);
  $("#tTaxa").textContent = t.taxa === 0 ? (modo === "retirada" ? "Retirada" : "Grátis") : brl(t.taxa);
  $("#tTotal").textContent = brl(t.total);

  var bar = $("#freeBar");
  if(modo === "entrega" && t.sub > 0){
    bar.hidden = false;
    if(t.sub >= FRETE_GRATIS){
      $("#freeText").innerHTML = "<strong>Entrega grátis desbloqueada!</strong> O ninja aprova.";
      $("#freeFill").style.width = "100%";
    } else {
      $("#freeText").innerHTML = "Faltam <strong>"+brl(FRETE_GRATIS - t.sub)+"</strong> para entrega grátis.";
      $("#freeFill").style.width = Math.min(100, t.sub / FRETE_GRATIS * 100) + "%";
    }
  } else { bar.hidden = true; }

  var fc = $("#floatCart");
  fc.classList.toggle("has-items", t.qtd > 0);
  $("#floatLabel").textContent = "Ver meu pedido · " + t.qtd + (t.qtd === 1 ? " item" : " itens");
  $("#floatTotal").textContent = brl(t.total);
}
renderCart();

document.addEventListener("click", function(e){
  var add = e.target.closest("[data-add]");
  if(add){
    var id = add.dataset.add;
    cart[id] = (cart[id] || 0) + 1;
    renderCart();
    toast(ALL[id].nome + " adicionado ao pedido");
    var old = add.textContent;
    add.textContent = "Adicionado ✓"; add.classList.add("added");
    setTimeout(function(){ add.textContent = old; add.classList.remove("added"); }, 1300);
    return;
  }
  var inc = e.target.closest("[data-inc]");
  if(inc){ cart[inc.dataset.inc]++; renderCart(); return; }
  var dec = e.target.closest("[data-dec]");
  if(dec){
    var d = dec.dataset.dec;
    cart[d]--; if(cart[d] <= 0) delete cart[d];
    renderCart();
  }
});

/* ---------- drawer ---------- */
function openDrawer(){
  $("#drawer").classList.add("open"); $("#overlay").classList.add("open");
  $("#drawer").setAttribute("aria-hidden","false");
  document.body.style.overflow = "hidden";
}
function closeDrawer(){
  $("#drawer").classList.remove("open"); $("#overlay").classList.remove("open");
  $("#drawer").setAttribute("aria-hidden","true");
  document.body.style.overflow = "";
}
$("#openCart").addEventListener("click", openDrawer);
$("#floatCartBtn").addEventListener("click", openDrawer);
$("#closeCart").addEventListener("click", closeDrawer);
$("#overlay").addEventListener("click", closeDrawer);
document.addEventListener("keydown", function(e){ if(e.key === "Escape") closeDrawer(); });

/* ---------- entrega / retirada ---------- */
function setModo(m){
  modo = m;
  $("#segEntrega").classList.toggle("active", m === "entrega");
  $("#segRetirada").classList.toggle("active", m === "retirada");
  $("#fieldEndereco").style.display = m === "entrega" ? "" : "none";
  renderCart();
}
$("#segEntrega").addEventListener("click", function(){ setModo("entrega"); });
$("#segRetirada").addEventListener("click", function(){ setModo("retirada"); });

/* ---------- enviar WhatsApp ---------- */
$("#sendWhats").addEventListener("click", function(){
  var t = cartTotals();
  if(t.qtd === 0){ toast("Adicione pelo menos um item ao pedido"); return; }
  var nome = $("#fNome"), end = $("#fEndereco");
  nome.classList.remove("err"); end.classList.remove("err");
  if(!nome.value.trim()){ nome.classList.add("err"); nome.focus(); toast("Conta pra gente seu nome"); return; }
  if(modo === "entrega" && !end.value.trim()){ end.classList.add("err"); end.focus(); toast("Precisamos do endereço de entrega"); return; }

  var linhas = ["Olá, Ninja Sushi! Quero fazer um pedido:", ""];
  Object.keys(cart).forEach(function(id){
    linhas.push(cart[id] + "x " + ALL[id].nome + " — " + brl(ALL[id].preco * cart[id]));
  });
  linhas.push("", "Subtotal: " + brl(t.sub));
  if(modo === "entrega") linhas.push("Entrega: " + (t.taxa === 0 ? "grátis" : brl(t.taxa)));
  linhas.push("Total: " + brl(t.total), "");
  linhas.push("Nome: " + nome.value.trim());
  linhas.push(modo === "entrega" ? "Entregar em: " + end.value.trim() : "Retirada no balcão");
  linhas.push("Pagamento: " + $("#fPagamento").value);
  var obs = $("#fObs").value.trim();
  if(obs) linhas.push("Observações: " + obs);

  window.open("https://wa.me/" + WHATS + "?text=" + encodeURIComponent(linhas.join("\n")), "_blank");
  toast("Pedido pronto! É só enviar no WhatsApp");
});

/* ---------- reveal + contadores ---------- */
var io = new IntersectionObserver(function(entries){
  entries.forEach(function(en){
    if(!en.isIntersecting) return;
    en.target.classList.add("in");
    en.target.querySelectorAll("[data-count]").forEach(function(el){
      if(el.dataset.done) return; el.dataset.done = 1;
      var target = parseFloat(el.dataset.count), dec = parseInt(el.dataset.decimal || "0", 10);
      var start = null;
      function step(ts){
        if(!start) start = ts;
        var p = Math.min(1, (ts - start) / 1400);
        var v = target * (1 - Math.pow(1 - p, 3));
        el.textContent = dec ? (v / 10).toFixed(1).replace(".", ",") : Math.round(v);
        if(p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
    io.unobserve(en.target);
  });
}, { threshold: 0.14 });
document.querySelectorAll(".reveal").forEach(function(el){ io.observe(el); });

/* ---------- parallax ---------- */
var pxEls = Array.prototype.slice.call(document.querySelectorAll("[data-parallax]"));
var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if(!reduced && pxEls.length){
  var ticking = false;
  function parallax(){
    var vh = window.innerHeight;
    pxEls.forEach(function(el){
      var r = el.parentElement.getBoundingClientRect();
      if(r.bottom < 0 || r.top > vh) return;
      var progress = (r.top + r.height / 2 - vh / 2) / vh;
      el.style.transform = "translateY(" + (progress * parseFloat(el.dataset.parallax) * -100) + "px)";
    });
    ticking = false;
  }
  window.addEventListener("scroll", function(){
    if(!ticking){ ticking = true; requestAnimationFrame(parallax); }
  }, { passive: true });
  parallax();
}
