const experimentId = Number(new URLSearchParams(window.location.search).get("exp")) || 1;
const experiment = LAB_EXPERIMENTS.find(function (item) { return item.id === experimentId; }) || LAB_EXPERIMENTS[0];
document.title = "Experiment " + experiment.id + " - My Java Lab";
document.getElementById("experiment-header").innerHTML = '<p class="eyebrow">Experiment ' + experiment.id + '</p><h1>' + experiment.title + '</h1><p>' + experiment.aim + '</p>';
document.getElementById("experiment-nav").innerHTML = LAB_EXPERIMENTS.map(function (item) {
  return '<a class="' + (item.id === experiment.id ? "active" : "") + '" href="experiment.html?exp=' + item.id + '">' + item.id + ". " + item.title + "</a>";
}).join("");
document.getElementById("program-list").innerHTML = experiment.programs.map(function (program, index) {
  return '<a class="program-card" href="program.html?exp=' + experiment.id + '&program=' + index + '"><span>Program ' + (index + 1) + '</span><strong>' + program.label + '</strong><em>Open Learn and Practice Mode &rarr;</em></a>';
}).join("");
