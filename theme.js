function siteTheme(name){
 document.body.dataset.theme=name;
 setTheme(name);
}
siteTheme(activeSeason(true));
$('season').onclick=()=>siteTheme(seasons[(seasons.indexOf(document.body.dataset.theme)+1)%seasons.length]);
followTheme(siteTheme);
watchSeason(siteTheme);
snowfall();
