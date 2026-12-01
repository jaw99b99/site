/* Langue et filtres des pages « projets scolaires » */
(function(){
  var dict=(typeof translations!=='undefined')?translations:{};
  var LANGS=['fr','en','nl'];
  var L='fr';
  try{var s=localStorage.getItem('lang');if(LANGS.indexOf(s)>-1)L=s;}catch(e){}
  var extra={
    fr:{nav_services:'Ce que je fais',nav_projets:'Projets',nav_scolaire:'Projets scolaires',nav_apropos:'À propos',nav_contact:'Me contacter',retour_accueil:'Accueil',btn_back_home:'← Accueil'},
    en:{nav_services:'What I do',nav_projets:'Projects',nav_scolaire:'School projects',nav_apropos:'About',nav_contact:'Contact me',retour_accueil:'Home',btn_back_home:'← Home'},
    nl:{nav_services:'Wat ik doe',nav_projets:'Projecten',nav_scolaire:'Schoolprojecten',nav_apropos:'Over mij',nav_contact:'Contact',retour_accueil:'Home',btn_back_home:'← Home'}
  };
  function apply(){
    var d=dict[L]||{}, e=extra[L];
    document.documentElement.lang=L;
    document.querySelectorAll('[data-i18n]').forEach(function(n){
      var k=n.getAttribute('data-i18n'), v=e[k]||d[k];
      if(v) n.textContent=v;
    });
    document.querySelectorAll('.lang button').forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-lang')===L);});
  }
  document.querySelectorAll('.lang button').forEach(function(b){
    b.addEventListener('click',function(){L=b.getAttribute('data-lang');try{localStorage.setItem('lang',L);}catch(e){}apply();});
  });
  var y=document.getElementById('y');if(y)y.textContent=new Date().getFullYear();
  document.querySelectorAll('.filter-btn').forEach(function(b){
    b.addEventListener('click',function(){
      document.querySelectorAll('.filter-btn').forEach(function(x){x.classList.toggle('active',x===b);});
      var f=b.getAttribute('data-filter');
      document.querySelectorAll('.portfolio-item').forEach(function(it){it.hidden=!(f==='all'||it.getAttribute('data-category')===f);});
    });
  });
  apply();
})();
