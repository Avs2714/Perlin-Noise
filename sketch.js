let xoffSlider;
let yoffSlider;
let octavesSlider;
let falloffSlider;

function setup() {
  createCanvas(640, 400);
  colorMode(HSB);
  createControls(280);
}

function draw() {
 noiseDetail(octavesSlider.value(),falloffSlider.value());
 const xoffValue=xoffSlider.value();
 const yoffValue=yoffSlider.value();
  
 loadPixels();
  let xoff=0.0;
  for(let x=0;x<width;x++)
    {
      let yoff=0.0;
      for(let y=0;y<height;y++)
        {
           const bright=map(noise(xoff,yoff),0,1,0,255);
           const hue=map(noise(xoff,yoff),0,1,0,360);
           const col=color(hue,100,bright);
          set(x,y,col);
          yoff+=yoffValue;
        }
      xoff+=xoffValue;
  
    }
  updatePixels();
  
}
function createControls(ypos)
{
  let xpos=0;
  
  cpTitle = createP("Perlin Noise");
  cpTitle.position(xpos,0);
  cpTitle.style("font-size", "14pt");
  cpTitle.style("font-weight", "bold");
  xpos += 80;
  
  randomizeButton=createButton("Randomize");
  randomizeButton.position(xpos-50, ypos+90);
  randomizeButton.mousePressed(randomizeButtonClicked);
  
  octavesTitle=createP("Octaves");
  octavesTitle.position(xpos+50,ypos+70);
  xpos+=160;
  
  octavesSlider=createSlider(1,10,4,1);
  octavesSlider.position(xpos-50,ypos+90);
  octavesSlider.size(80);
  xpos+=100;
  
  falloffTitle=createP("Falloff");
  falloffTitle.position(xpos-70,ypos+70);
  xpos+=50;
  
  falloffSlider=createSlider(0,1,0.5,0);
  falloffSlider.position(xpos-80,ypos+90);
  falloffSlider.size(80);
  xpos+=50;
  
  xoffTitle=createP("xoff");
  xoffTitle.position(xpos-50,ypos+70);
  xpos+=30;
  
  xoffSlider=createSlider(0.01, 0.1, 0.01, 0.0);
  xoffSlider.position(xpos-50,ypos+90);
  xoffSlider.size(80);
  xpos+=100;
  
  yoffTitle=createP("yoff");
  yoffTitle.position(xpos-50,ypos+70);
  xpos+=30;
  
  yoffSlider=createSlider(0.01, 0.1, 0.01, 0.0);
  yoffSlider.position(xpos-50,ypos+90);
  yoffSlider.size(80);
  xpos+=100;
}
function randomizeButtonClicked()
{
  noiseSeed(random(0,1000000));
}