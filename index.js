


// JSON.stringify=> JS Objct => json object
// JSON.parse => JSON Object => js object




// fs => hada module dyal node.js file system bach n9dero nkhdemo m3a les file btari9at async/wait 


const fs = require("fs");
const prompt=require("prompt-sync")();
let classe=[]

async function readJdon(path){
    try{
        // __dirname => howa wahd varaible spécifique f nodejs kkaykon fih lmassar dyal folder kamel lif had file likhadama fiha ana db 
        // + "/data.json" => y3ni bghina nwaslo lfile data.json likayn f nfss folder y3ni zdna name dyalo lamassar dyal folder
        //  const path = __dirname + "/data.json"; 
         const PT = __dirname + "/" + path; 
        //  kay9ra contunie dyal file bsighat text
        // fs.readFile Darory khasha utf8 bach trja3 string
        // utf8 ila madernahax ghadi butter
        // butter => mo3tayat b chiffre machi string omachi json object
        const raw=await fs.readFile(PT,"utf8");
        // kay7wel text il Object
        const data=JSON.parse(raw);
        return data;


    }catch(err){
        // ENOENT => file not found
        if(err.code === "ENOENT") return null;
        // //  error serious f7al json malformed

        throw err;
       


    }


}
(async ()=> {
    // kan3ayto 3la function readJson ontsanaw reslt sour forma aray/objct ila mal9ahch(file) ghadi yraj3 lina null
    const data=await readJdon('data.json'  );
   
})();

 




function AjouterEleve(){
    let nom=prompt("Entrer Nom d'éleve : ");
    const eleve={
        id:classe.length+1,
        nom:nom,
        present:false,
        competences:{}
    }
    classe.push(eleve)
    console.log("ajouter eleve ")


}

function MarquePresence(){
    let idPR =Number(prompt("entre id de elve qui changer la présence :"))
    let elePresence=classe.find(obj=>obj.id===idPR)

    if(!elePresence){
        console.log("ne trouve  aucun eleve de cette id ")
    }
    else{
        let repencePresence=prompt("entrer (OUI)=> present ou (NON)=> absente").toLocaleLowerCase();

        if(repencePresence==="oui"){
            elePresence.present=true
            console.table(classe)
        }
        else if(repencePresence==="non"){
            elePresence.present=false
            console.table(classe)

        }
    }
}




function  AjouterCompetence(){
    let idEleve=Number(prompt("entrer id de éléve :"))
    let CherElev=classe.find(obj=>obj.id===idEleve)
    if(!CherElev){
        console.log(`had eleve li id dyalo ${idEleve} makaynch !`)
    }
    else{
        let cptc=prompt("entrer compétance : ");
        let NV=prompt("enter niveau de cette compétance : ")
        CherElev.competences[cptc]=NV
        console.log("competence ajouter")
        console.table(classe)
    }

 }

 function AfficherEleve(){
let IDELV = Number(prompt("entre id de eleve qui vas afficher : "))
    let elvsSrearch=classe.find(obj=>obj.id===IDELV)
    if(!elvsSrearch){
        console.log(" ne trouve aucun eleve  de cette id !")
    }
    else{
        
        
       
        console.table("id :"+elvsSrearch.id)
        console.table("Nom :"+elvsSrearch.nom)
        console.table("présence :"+elvsSrearch.present)
        console.table("compétence :")
        for(let key in elvsSrearch.competences){
            console.log(` ${key} : ${elvsSrearch.competences[key]}`)
        }
     
    }
 }
 
function ListerElevesValide() {

    let valid = [];
    if(classe.length===0){
        console.log("ne trouve pas aucun eleve dans le table")
    }
    else{


        
            for (let elve of classe) {
                for (let key in elve.competences) {
                    let NIV = elve.competences[key].trim().toLowerCase();
                    if (NIV === "bon" || NIV === "excellent"  ) {
                        valid.push(elve);
                        break;
                        
              }
                }
            }
        
            console.table(valid);
    }

}




function Enregistrer() {
    fs.writeFileSync("data.json", JSON.stringify(classe), "utf8");
    console.log("enregistre ");
}










const menu=`
        

----------- Menu des Option possible dans un----------

0 : Quitter l’application
1 : Ajouter une éléve 
2 : Marquer leur présense 
3 : Attribuer des niveaux de compétence 
4 : Consulter une fiche complète  
5 : Lister les élèves validants 
6 : Enregistrer et relire les données dans un fichier JSON 



`
console.log(menu);
while(menu){
    let Option=Number(prompt("Entrer L'option :"));
    if(Option===0){
        console.log("merçi ")
        break
    }
    switch(Option){
        case 1:
            AjouterEleve();
            break;
        case 2 :
            MarquePresence();
            
            break;
        case 3 :
           AjouterCompetence();
            
            break;
        case 4 :
           
          AfficherEleve();
            break;
        case 5 :
           ListerElevesValide();
            break;
        case 6 :
             Enregistrer();
            break;
    
        default :
        console.log(menu);
        break;
    }
}