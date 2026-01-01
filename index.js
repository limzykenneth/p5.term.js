export default function(p5, fn, lifecycles){
	let buffer = [];
	lifecycles.predraw = function(){
		process.stdout.write("\x1Bc");
	};

	lifecycles.postdraw = function(){
		process.stdout.write(
			buffer.join("").replace(new RegExp(`(.{${this.width}})(?!$)`, "g"), "$1\n")
		);
	};

	class TerminalRenderer {
		width;
		height;

		states = {
			strokeColor: "black",
			fillColor: "white",
			rectMode: "center"
		}

		constructor(pInst, w, h){
			this.width = w;
			this.height = h;
			buffer = new Array(w * h);
			buffer.fill(" ");
		}

		_applyDefaults() {
		}

		resetMatrix() {
		}

		background() {
			buffer.fill("█");
		}

		rect([x, y, w, h]) {
			x = Math.floor(x);
			y = Math.floor(y);
			w = Math.floor(w);
			h = Math.floor(h);
			for(let j = y; j < h + y; j++){
				for(let i = x; i < w + x; i++){
					if(j * this.width + i < buffer.length){
						buffer[j * this.width + i] = " ";
					}
				}
			}
		}
	}

	p5.renderers.terminalRenderer = TerminalRenderer;
};