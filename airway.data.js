/* AirwayLab educational centerline graph.
 * Coordinates and radii are original schematic placeholders, not CT-derived.
 * Segment labels are for orientation and require clinician review.
 */
window.AIRWAY_DATA = {
  units: "arbitrary model units",
  source: "AirwayLab schematic educational model",
  branches: [
    {id:"trachea",name:"Trachea",region:"Central airway",parent:null,points:[[0,0,4.8,0.78],[0,0,3.8,0.76],[0,0,2.8,0.73],[0,0,1.8,0.70],[0,0,0.8,0.67],[0,0,0,0.64]],children:["carina"]},
    {id:"carina",name:"Carina",region:"Central airway",parent:"trachea",points:[[0,0,0,0.64],[0,0,-0.35,0.61]],children:["right-main","left-main"]},
    {id:"right-main",name:"Right main bronchus",region:"Right lung",parent:"carina",points:[[0,0,-0.35,0.61],[0.42,0,-0.72,0.54],[0.9,0,-1.02,0.48],[1.35,0,-1.28,0.43]],children:["right-upper","bronchus-intermedius"]},
    {id:"left-main",name:"Left main bronchus",region:"Left lung",parent:"carina",points:[[0,0,-0.35,0.61],[-0.42,0,-0.72,0.54],[-0.92,0,-1.04,0.48],[-1.45,0,-1.34,0.43],[-1.95,0,-1.58,0.39]],children:["left-upper","left-lower"]},
    {id:"right-upper",name:"Right upper lobe bronchus",region:"Right upper lobe",parent:"right-main",points:[[1.35,0,-1.28,0.44],[1.28,0.28,-1.02,0.34],[1.62,0.55,-0.94,0.27]],children:["rb1","rb2","rb3"]},
    {id:"bronchus-intermedius",name:"Bronchus intermedius",region:"Right lung",parent:"right-main",points:[[1.35,0,-1.28,0.43],[1.58,-0.05,-1.72,0.38],[1.88,-0.1,-2.18,0.34]],children:["right-middle","right-lower"]},
    {id:"right-middle",name:"Right middle lobe bronchus",region:"Right middle lobe",parent:"bronchus-intermedius",points:[[1.88,-0.1,-2.18,0.33],[2.15,-0.42,-2.35,0.25],[2.55,-0.72,-2.62,0.2]],children:["rb4","rb5"]},
    {id:"right-lower",name:"Right lower lobe bronchus",region:"Right lower lobe",parent:"bronchus-intermedius",points:[[1.88,-0.1,-2.18,0.33],[2.0,-0.18,-2.68,0.29],[2.12,-0.26,-3.28,0.25]],children:["rb6","rb7","rb8","rb9","rb10"]},
    {id:"left-upper",name:"Left upper lobe bronchus",region:"Left upper lobe",parent:"left-main",points:[[-1.95,0,-1.58,0.38],[-2.15,0.3,-1.72,0.3],[-2.55,0.58,-1.9,0.24]],children:["lb1-2","lb3","lb4","lb5"]},
    {id:"left-lower",name:"Left lower lobe bronchus",region:"Left lower lobe",parent:"left-main",points:[[-1.95,0,-1.58,0.38],[-2.1,-0.12,-2.05,0.31],[-2.32,-0.22,-2.62,0.26]],children:["lb6","lb7-8","lb9","lb10"]},
    {id:"rb1",name:"B1 · Apical segment",region:"Right upper lobe",parent:"right-upper",points:[[1.62,0.55,-0.94,0.27],[1.65,0.95,-0.55,0.18],[1.72,1.35,-0.2,0.12]],children:[]},
    {id:"rb2",name:"B2 · Posterior segment",region:"Right upper lobe",parent:"right-upper",points:[[1.62,0.55,-0.94,0.27],[1.95,0.72,-1.02,0.18],[2.35,0.88,-1.1,0.12]],children:[]},
    {id:"rb3",name:"B3 · Anterior segment",region:"Right upper lobe",parent:"right-upper",points:[[1.62,0.55,-0.94,0.27],[1.52,0.82,-1.3,0.18],[1.46,1.08,-1.65,0.12]],children:[]},
    {id:"rb4",name:"B4 · Lateral segment",region:"Right middle lobe",parent:"right-middle",points:[[2.55,-0.72,-2.62,0.2],[2.95,-0.55,-2.7,0.13],[3.3,-0.38,-2.78,0.09]],children:[]},
    {id:"rb5",name:"B5 · Medial segment",region:"Right middle lobe",parent:"right-middle",points:[[2.55,-0.72,-2.62,0.2],[2.62,-1.05,-2.85,0.13],[2.68,-1.36,-3.08,0.09]],children:[]},
    {id:"rb6",name:"B6 · Superior segment",region:"Right lower lobe",parent:"right-lower",points:[[2.12,-0.26,-3.28,0.25],[2.38,0.05,-3.52,0.16],[2.66,0.34,-3.76,0.1]],children:[]},
    {id:"rb7",name:"B7 · Medial basal segment",region:"Right lower lobe",parent:"right-lower",points:[[2.12,-0.26,-3.28,0.25],[2.45,-0.5,-3.65,0.15],[2.78,-0.72,-4.02,0.1]],children:[]},
    {id:"rb8",name:"B8 · Anterior basal segment",region:"Right lower lobe",parent:"right-lower",points:[[2.12,-0.26,-3.28,0.25],[2.42,-0.15,-3.78,0.15],[2.72,-0.05,-4.28,0.1]],children:[]},
    {id:"rb9",name:"B9 · Lateral basal segment",region:"Right lower lobe",parent:"right-lower",points:[[2.12,-0.26,-3.28,0.25],[2.0,-0.65,-3.82,0.15],[1.88,-1.04,-4.36,0.1]],children:[]},
    {id:"rb10",name:"B10 · Posterior basal segment",region:"Right lower lobe",parent:"right-lower",points:[[2.12,-0.26,-3.28,0.25],[2.3,-0.62,-3.85,0.15],[2.48,-0.98,-4.42,0.1]],children:[]},
    {id:"lb1-2",name:"B1+2 · Apicoposterior segment",region:"Left upper lobe",parent:"left-upper",points:[[-2.55,0.58,-1.9,0.24],[-2.85,0.92,-1.58,0.14],[-3.15,1.25,-1.26,0.09]],children:[]},
    {id:"lb3",name:"B3 · Anterior segment",region:"Left upper lobe",parent:"left-upper",points:[[-2.55,0.58,-1.9,0.24],[-2.95,0.65,-2.02,0.14],[-3.35,0.72,-2.14,0.09]],children:[]},
    {id:"lb4",name:"B4 · Superior lingular segment",region:"Left upper lobe",parent:"left-upper",points:[[-2.55,0.58,-1.9,0.24],[-2.72,0.25,-2.28,0.14],[-2.9,-0.08,-2.66,0.09]],children:[]},
    {id:"lb5",name:"B5 · Inferior lingular segment",region:"Left upper lobe",parent:"left-upper",points:[[-2.55,0.58,-1.9,0.24],[-2.9,0.42,-2.48,0.14],[-3.25,0.26,-3.06,0.09]],children:[]},
    {id:"lb6",name:"B6 · Superior segment",region:"Left lower lobe",parent:"left-lower",points:[[-2.32,-0.22,-2.62,0.26],[-2.55,0.08,-2.98,0.15],[-2.78,0.38,-3.34,0.1]],children:[]},
    {id:"lb7-8",name:"B7+8 · Anteromedial basal segment",region:"Left lower lobe",parent:"left-lower",points:[[-2.32,-0.22,-2.62,0.26],[-2.75,-0.42,-3.08,0.15],[-3.18,-0.62,-3.54,0.1]],children:[]},
    {id:"lb9",name:"B9 · Lateral basal segment",region:"Left lower lobe",parent:"left-lower",points:[[-2.32,-0.22,-2.62,0.26],[-2.18,-0.62,-3.12,0.15],[-2.04,-1.02,-3.62,0.1]],children:[]},
    {id:"lb10",name:"B10 · Posterior basal segment",region:"Left lower lobe",parent:"left-lower",points:[[-2.32,-0.22,-2.62,0.26],[-2.62,-0.75,-3.18,0.15],[-2.92,-1.28,-3.74,0.1]],children:[]}
  ]
};
