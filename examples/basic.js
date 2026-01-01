import p5 from "p5/node";
import terminalRenderer from "../index.js";

p5.registerAddon(terminalRenderer);

const sketch = function(p){
	p.setup = function(){
		p.createCanvas(process.stdout.columns, process.stdout.rows, "terminalRenderer");
	};

	p.draw = function(){
		p.background(0);
		p.rect(
			p.width/2,
			p.height/2,
			4,
			2
		);
	};
};

new p5(sketch);