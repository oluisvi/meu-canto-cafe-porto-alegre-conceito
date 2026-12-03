const items=[
  {name:"Espresso / carioca / simples",category:"Cafés",price:8,detail:"Um café curto para começar bem."},
  {name:"Espresso / carioca duplo",category:"Cafés",price:12,detail:"Mais café, no seu ritmo."},
  {name:"Cortado simples",category:"Cafés",price:12,detail:"Espresso com um toque de leite."},
  {name:"Cortado duplo",category:"Cafés",price:15,detail:"Uma pausa cremosa e intensa."},
  {name:"Café passado",category:"Cafés",price:10,detail:"Clássico, coado e acolhedor."},
  {name:"Mocaccino",category:"Cafés",price:18,detail:"Café e chocolate em uma só xícara."},
  {name:"Cappuccino",category:"Cafés",price:18,detail:"Espresso com leite cremoso."},
  {name:"Chocolate suíço",category:"Cafés",price:18,detail:"Uma bebida para os dias mais lentos."},
  {name:"Chá Twinings",category:"Cafés",price:10,detail:"Consulte os sabores disponíveis."},
  {name:"Café moído Doppio · 250 g",category:"Cafés",price:40,detail:"Para levar um pouco do café para casa."},
  {name:"Café em grãos Doppio · 250 g",category:"Cafés",price:40,detail:"Grãos para preparar do seu jeito."},
  {name:"Água com ou sem gás",category:"Bebidas",price:null,detail:"Consulte o valor atualizado."},
  {name:"Refrigerante · lata",category:"Bebidas",price:null,detail:"Opções de 220 ml e 350 ml no cardápio da casa."},
  {name:"Suco natural · 410 ml",category:"Bebidas",price:null,detail:"Consulte sabores e valor."},
  {name:"Suco integral",category:"Bebidas",price:null,detail:"Laranja ou uva · consulte o valor."},
  {name:"Red Bull",category:"Bebidas",price:null,detail:"Consulte disponibilidade e valor."},
  {name:"Corona Long Neck",category:"Bebidas",price:16,detail:"Valor conforme o cardápio compartilhado; confirmar disponibilidade."},
  {name:"Heineken Long Neck",category:"Bebidas",price:16,detail:"Valor conforme o cardápio compartilhado; confirmar disponibilidade."},
  {name:"Salgados",category:"Salgados",price:12,detail:"Consulte os sabores do dia."},
  {name:"Pão de queijo · 90 g",category:"Salgados",price:12,detail:"Também recheado com goiabada · R$ 15."},
  {name:"Bauru de frango",category:"Salgados",price:15,detail:"Um lanche clássico da casa."},
  {name:"Bauru napolitano",category:"Salgados",price:15,detail:"Consulte disponibilidade."},
  {name:"Bauru de calabresa",category:"Salgados",price:15,detail:"Consulte disponibilidade."},
  {name:"Misto quente",category:"Salgados",price:18,detail:"Pão quentinho, queijo e presunto."},
  {name:"Doguinho",category:"Salgados",price:15,detail:"Salsicha, cream cheese ou cheddar."},
  {name:"Pão de batata",category:"Salgados",price:15,detail:"Requeijão, carne com requeijão ou frango com requeijão."},
  {name:"Quindim",category:"Doces",price:12,detail:"Doce clássico em porção individual."},
  {name:"Cookies",category:"Doces",price:12,detail:"Consulte sabores disponíveis."},
  {name:"Donuts",category:"Doces",price:15,detail:"Consulte sabores disponíveis."},
  {name:"Brownie tradicional",category:"Doces",price:18,detail:"Chocolate para acompanhar seu café."},
  {name:"Brownie com sorvete e calda",category:"Doces",price:22,detail:"Uma combinação para dividir ou não."},
  {name:"Brownie com Nutella",category:"Doces",price:22,detail:"Consulte disponibilidade."},
  {name:"Brownie com doce de leite",category:"Doces",price:22,detail:"Consulte disponibilidade."},
  {name:"Brigadeiro / branquinho",category:"Doces",price:12,detail:"Consulte sabores disponíveis."},
  {name:"Fatia de bolo",category:"Doces",price:12,detail:"Sabores do dia — consulte a equipe."},
  {name:"Fatia de torta",category:"Doces",price:18,detail:"Sabores do dia — consulte a equipe."},
  {name:"Açaí · 300 ml",category:"Açaí",price:20,detail:"Até 3 acompanhamentos incluídos."},
  {name:"Açaí · 400 ml",category:"Açaí",price:22,detail:"Até 3 acompanhamentos incluídos."},
  {name:"Açaí · 500 ml",category:"Açaí",price:25,detail:"Até 3 acompanhamentos incluídos."},
  {name:"Prato do dia",category:"Almoço",price:35,detail:"Consulte a opção e disponibilidade do dia."},
  {name:"Salada Farroupilha · simples",category:"Almoço",price:15,detail:"Com 2 fatias de pão de forma."},
  {name:"Salada Farroupilha · dupla",category:"Almoço",price:18,detail:"Com 3 fatias de pão de forma."},
  {name:"Salada Caesar",category:"Almoço",price:25,detail:"Consulte os ingredientes com a equipe."},
  {name:"Quiche",category:"Almoço",price:15,detail:"Lorraine/bacon, alho-poró, frango com requeijão ou 4 queijos."},
  {name:"Omelete",category:"Almoço",price:25,detail:"Presunto e queijo, marguerita ou queijo e requeijão."},
  {name:"Pão na chapa com ovos e bacon",category:"Almoço",price:30,detail:"Uma opção para uma refeição mais reforçada."},
  {name:"Baguete de carne de panela",category:"Almoço",price:35,detail:"Creme de quatro queijos, cebola caramelizada, rúcula, barbecue e muçarela."},
  {name:"Baguete de frango",category:"Almoço",price:35,detail:"Frango desfiado, maionese da casa, pesto, provolone, alface e tomate."}
];
const grid=document.querySelector('#product-grid'),count=document.querySelector('#menu-count'),search=document.querySelector('#search'),title=document.querySelector('#results-title');
let category='Tudo';
const money=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
function render(){
  const q=search.value.trim().toLocaleLowerCase('pt-BR');
  const shown=items.filter(x=>(category==='Tudo'||x.category===category)&&(!q||`${x.name} ${x.category} ${x.detail}`.toLocaleLowerCase('pt-BR').includes(q)));
  count.textContent=`${shown.length} ${shown.length===1?'opção':'opções'} · cardápio demonstrativo`;
  title.textContent=q?`Resultados para “${search.value.trim()}”`:category==='Tudo'?'Favoritos da casa':category;
  grid.innerHTML=shown.length?shown.map(x=>`<article class="product-card"><div class="product-top"><span class="product-category">${x.category}</span><span aria-hidden="true">↗</span></div><h4>${x.name}</h4><p class="product-detail">${x.detail}</p><div class="product-bottom"><span class="product-price">${x.price===null?'Consulte':money(x.price)}</span><a class="product-ask" target="_blank" rel="noreferrer" href="https://wa.me/5551996071234?text=${encodeURIComponent(`Oi! Vi o item “${x.name}” no cardápio do Meu Canto Café. Poderiam confirmar disponibilidade e valor?`)}">Consultar</a></div></article>`).join(''):'<div class="empty-state">Não encontrei esse item. Tente outra busca ou fale com a equipe.</div>';
}
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{document.querySelector('.filter.active')?.classList.remove('active');btn.classList.add('active');category=btn.dataset.category;render()}));
search.addEventListener('input',render);render();
