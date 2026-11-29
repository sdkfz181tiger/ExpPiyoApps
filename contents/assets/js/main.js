console.log("main.js!!");

const KEY_STORAGE  = "apps";

const MODE_LOADING = 0;
const MODE_TITLE   = 1;

const myData = {
	mode: MODE_LOADING,
}

// Vue.js
const app = Vue.createApp({
	data(){
		return myData;
	},
	created(){
		console.log("created!!");
	},
	mounted(){
		console.log("mounted!!");
		this.changeMode(MODE_TITLE);

		// Icons
		loadAxios("./contents/nkgc/template/games/data.json", json=>{

			const tbody = document.querySelector("#nkgc-icons tbody");
			json["data"].forEach((item, index) => {
				if (index % 4 === 0) {
					const tr = document.createElement("tr");
					tbody.appendChild(tr);
				}
				const tr = tbody.lastElementChild;
				const td = document.createElement("td");
				td.className = "pb-1";
				td.innerHTML = `
					<a class="btn btn-light btn-lg mx-2"
					   href="./contents/nkgc/template/index.html?id=${item.id}">
						<img src="./contents/nkgc/template/games/${item.id}.png">
					</a><br>
					<small>${item.title}</small>
				`;
				tr.appendChild(td);
			});

		}, (err)=>{
			showToast("Error", "0 min ago", "通信エラーです");
		});
	},
	methods:{
		changeMode(mode){
			if(this.mode == mode) return;
			this.mode = mode;
		}
	}
});

// Components(imobile)
app.component("imobile", {
	props: ["ad", "id"],
	created(){
		console.log("created");
	},
	mounted(){
		// Axios
		loadAxios("./contents/assets/imobile.json", json=>{
			const type = (this.isMobile())?"sp":"pc";
			const params = json[this.ad][type];
			this.loadBanner(params["pid"], params["mid"], params["asid"]);
		}, (err)=>{
			showToast("Error", "0 min ago", "通信エラーです");
		});
	},
	methods:{
		isMobile(){
			return navigator.userAgent.match(/iPhone|Android.+Mobile/);
		},
		loadBanner(pid, mid, asid){
			if(pid == "" || mid == "" || asid == "") return;
			console.log("loadBanner:", pid, mid, asid, this.id);
			// Banner
			(window.adsbyimobile=window.adsbyimobile||[]).push({
				pid: pid, mid: mid, asid: asid, 
				type: "banner", display: "inline", elementid: this.id});
			const elem = document.getElementById(this.id);
			const imobile = document.createElement("script");
			imobile.src = "//imp-adedge.i-mobile.co.jp/script/v1/spot.js?20220104";
			imobile.setAttribute("async", "true");
			elem.after(imobile);
		}
	},
	template: '<div class="overflow-hidden" v-bind:id="id"></div>'
});

app.mount("#app");