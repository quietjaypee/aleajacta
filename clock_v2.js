// Deuxième version de l'horloge. Utiliser le concept d'objet pour représenter les clocks.

const clocks = [
	{title: "Titre", progress: 0, segments: 4},
]

const grid = document.getElementById("clock-grid")

function createClock(clock) {
	const clk = document.createElement("div")
	clk.setAttribute("class", "clock")
	const txt = document.createElement("input")
	txt.setAttribute("type", "text")
	txt.setAttribute("value", clock.title)
	clk.append(txt)
	const mb = document.createElement("button")
	mb.setAttribute("class", "minusButton")
	mb.innerHTML = "-"
	clk.append(mb)
	const pb = document.createElement("button")
	pb.setAttribute("class", "plusButton")
	pb.innerHTML = "+"
	clk.append(pb)
	const pr = document.createElement("progress")
	pr.setAttribute("value", clock.progress)
	pr.setAttribute("max", clock.segments)
	clk.append(pr)
	mb.addEventListener("click", () => {
		progDecrease(clock);
		clockUpdate(pr, clock)
	});
	pb.addEventListener("click", () => {
		progIncrease(clock);
		clockUpdate(pr, clock)
	});
	grid.append(clk)
}

function progIncrease(clock) {
	if (clock.progress < clock.segments) clock.progress++
}

function progDecrease(clock) {
	if (clock.progress != 0) clock.progress--
}

function clockUpdate(prg, clock) {
	prg.value = clock.progress	
}

