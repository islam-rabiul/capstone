import express from "express";
import bodyParser from "body-parser";
const app = express();
const port = 3000;
let selectedProjects=[];
let validImages=["PasswordValidator","ImageBlending","FrontendWebsite"];
let cImages=["CodingNinja","IIITAllahabad","Uhack"];
let selectedCertificate=[];
app.use(express.static("public"));

app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  
  res.render("index.ejs",{
    projects:selectedProjects
  });
  });
  app.get("/project",(req,res)=>{
    res.render("project.ejs",{
      projects:selectedProjects,
      image:validImages
    });
    });
  
  app.post("/check", (req, res) => {
    
    const projectName=req.body["Project"];
          
    if(validImages.includes(projectName)){
      if(!selectedProjects.includes(projectName)){
        selectedProjects.push(projectName);
        validImages=validImages.filter(item=> !selectedProjects.includes(item));
      }
    }
    res.render("project.ejs",{
      projects:selectedProjects,
      image:validImages
    });
      } );
      app.post("/del", (req, res) => {
    
        const projectName=req.body["Project"];
        if(selectedProjects.includes(projectName)){
          if(!validImages.includes(projectName)){
          validImages.push(projectName);
        selectedProjects=selectedProjects.filter(item=>! validImages.includes(item));
      }
        }
        res.render("project.ejs",{
          projects:selectedProjects,
          image:validImages
        });
      });
app.get("/certificate",(req,res)=>{
  res.render("certificate.ejs", {
    certificate:selectedCertificate,
      image:cImages
  });
  });
    
  app.post("/add", (req, res) => {
    
    const certificateName=req.body["Certificate"];
          
    if(cImages.includes(certificateName)){
      if(!selectedCertificate.includes(certificateName)){
        selectedCertificate.push(certificateName);
        cImages=cImages.filter(item=> !selectedCertificate.includes(item));
      }
    }
    res.render("certificate.ejs",{
      certificate:selectedCertificate,
      image:cImages
    });
      } );
      app.post("/delete", (req, res) => {
    
        const certificateName=req.body["Certificate"];
        if(selectedCertificate.includes(certificateName)){
          if(!cImages.includes(certificateName)){
          cImages.push(certificateName);
        selectedCertificate=selectedCertificate.filter(item=>! cImages.includes(item));
      }
        }
        res.render("certificate.ejs",{
          certificate:selectedCertificate,
          image:cImages
        });
      });
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
