/* To add a project: add an object here and put its id in ORDER and in the BOARDS trees in app.js.
   Pictures: [file, caption, alt text]. An array of pictures inside another array is stacked in one column. */
const I = (f, c, a, o) => ({ f, c, a: a || c, ...o });
const WORK = [
{ id:'ryan', kind:'me', name:'Ryan Gali', lines:[['RYAN','GALI'],['RYAN GALI']], wideLines:[['RYAN','GALI']], bg:'#fff', ink:'#000' },

{ id:'lagergang', kind:'product', name:'Lagergång', tag:'Lamp made from packaging',
  lines:[['LAGERGÅNG'],['LAGER','GÅNG']], boardLines:[['LAGERGÅNG']], bg:'#2B3B4A', ink:'#FFA21F', photo:'img/lager-hero.webp', pos:'50% 80%', photoCut:'cut/lamp.webp', tagTop:1,
  tb2:'#FFA21F', ti2:'#000',
  text:`<p class="lead">A hanging LED lamp made from its own packaging.</p>
    <p>This project is a critique of IKEA's lack of sustainable products. The outer packaging is reused as the body of the lamp.</p>
    <p>I also designed the product label and assembly instructions.</p>`,
  hero:I('lager-hero','Final lamp, lit','Kraft board lamp glowing amber against a blue felt wall'),
  pics:[
    I('lager-sketch','Sketches','Blue pen sketches of the lamp, its folding panels and LED strip',{fit:1}),
    I('lager-dieline','Dieline','Line drawing of the flat box with fold lines and dimensions',{fit:1}),
    [I('lager-bread1','Breadboard','Rough model made from a shipping box, seen from above'),I('lager-bread2','','Rough model from below with cream diffusers')],
    I('lager-lit','Prototype, lit','Model lamp lighting a felt wall and a stack of books'),
    I('lager-label','Label','Printed label on the folded kraft box reading Sustainable lighting, Lagergång'),
    I('lager-open','Unpackaged','Open box with cable, LED strip and cream diffusers'),
    I('lager-pack','Packaged','Hand holding the long closed package'),
    I('lager-render','Product render','Render of the lamp in a gold finish above a pool table')],
  strip:I('lager-steps','Assembly instructions','Four-step assembly drawing with the Gali label',{fit:1}) },

{ id:'workspace', kind:'product', name:'Yeti workspace collection', tag:'Yeti-inspired collection',
  lines:[['WORK','SPACE'],['WORKSPACE']], bg:'#93D6C1', ink:'#07243C', tb2:'#07243C', ti2:'#fff',
  text:`<p class="lead">A desk, portable fan and camera organizer based on Yeti's design language.</p>
    <p>I used user and market research, material exploration and cost analysis to develop a cohesive set of three products.</p>
    <p>Concept project, not affiliated with Yeti.</p>`,
  hero:I('work-hero','Collection in context','Render of a mint and navy desk with a storage box, a camera, a monitor and a small fan'),
  pics:[
    I('work-sketches','Early concepts','Sheet of small marker sketches of fans, boxes and desks',{fit:1}),
    I('work-sk-org','Organizer sketch','Marker drawing of a blue storage box with dividers',{fit:1}),
    I('work-sk-fan','Fan sketch','Marker drawing of a blue portable fan with handle',{fit:1}),
    I('work-sk-desk','Desk sketch','Marker drawing of a curved desk riser',{fit:1}),
    I('work-org-x','Organizer exploded view','Exploded render: top lid, padded storage compartments, hinge bracket, handle bar, bottom casing, screws'),
    [I('work-org-t','','Organizer from above'),I('work-org-b','','Organizer from the back')],
    I('work-fan-x','Fan exploded view','Exploded render: carabiner, button spring, motor, PCB, ion battery, USB-C port, fan, grill, plates'),
    [I('work-fan-f','','Fan from the front'),I('work-fan-b','','Fan from the back')],
    I('work-desk-x','Desk exploded view','Exploded render: cord hole cap, padding, joining bracket, bolt, heavy-duty legs'),
    [I('work-desk-t','','Desk from above'),I('work-desk-s','','Desk from the side')]] },

{ id:'stand-out', kind:'product', name:'The Stand-Out', tag:'Bar stool',
  lines:[['STAND','OUT'],['STAND-OUT']], bg:'#FF4B12', ink:'#fff', tb2:'#fff', ti2:'#000',
  text:`<p class="lead">A bar stool for adults who want furniture that is expressive as well as functional.</p>
    <p>The two-piece back is vacuum-formed plywood, joined to the seat with custom steel brackets. The low backrest encourages an upright posture for working, and color blocking defines the geometric form.</p>
    <dl><dt>Dimensions</dt><dd>35 x 15 x 15 in</dd><dt>Materials</dt><dd>Plywood, birch veneer, steel rods, vinyl, low-density foam</dd></dl>`,
  side:{ cut:'cut/stool.webp', box:'4% r:1% b:4% l:29%', a:'White and orange bar stool with a tall curved plywood back',
    calls:[['Vinyl cushion over foam',.2,.17],['Kerf-cut plywood',.2,.33],['Welded steel rods',.2,.62]] },
  pics:[
    I('stand-pose','Final stool','Person in overalls standing with one foot on the stool'),
    I('stand-close','Seat detail','Close view of the white seat against the orange back'),
    I('stand-p1','Joint sketches','Two marker sketches on plywood of the seat meeting the back'),I('stand-p2','Kerf cuts','Plywood disc next to a strip of plywood with close cuts'),I('stand-p3','Vacuum forming','Plywood sheet under a vacuum bag on a mold'),I('stand-p4','Plywood shells','Two curved plywood shells and the seat ring'),
    I('stand-p5','','Round seat base with a kerf-cut edge against the curved back'),I('stand-p6','Steel brackets','Two steel brackets with drilled holes'),I('stand-p7','','Dark wood disc with two recesses cut to the shape of the brackets'),I('stand-p8','Unpainted','Unpainted stool in front of a metal door'),
    I('stand-t1','Turnaround','Stool, three-quarter front view',{fit:1}),I('stand-t2','','Stool, front view',{fit:1}),I('stand-t3','','Stool, side view',{fit:1}),I('stand-t4','','Stool, three-quarter back view',{fit:1}),I('stand-t5','','Stool, back view',{fit:1})] },

{ id:'redline', stack:1, kind:'product', name:'Redline', tag:'Skateboard',
  lines:[['RED','LINE'],['REDLINE']], bg:'#000', ink:'#F01E0F', tb2:'#F01E0F', ti2:'#000',
  text:`<p class="lead">A custom skateboard, built from scratch.</p>
    <p>The underside features a laser-engraved version of Picasso's Guernica, finished in black and red paint. His signature appears on the top.</p>`,
  hero:I('red-hero','Final underside','Red and black skateboard deck with engraved Guernica figures'),
  pics:[
    [I('red-s1','Laser engraved','Bare wood panel with engraved lines'),I('red-s2','Black paint','Engraved panel with black paint in the lines and at the edges'),I('red-s3','Red paint','Panel covered in red paint'),I('red-s4','Finished panel','Panel in red and black')],
    I('red-person','Final top','Person holding the board upright, Picasso signature on bare wood')] },

{ id:'waveplay', kind:'product', name:'Waveplay', tag:'Bluetooth speaker',
  lines:[['WAVE','PLAY'],['WAVEPLAY']], bg:'#6FB7E9', ink:'#0A3D91', tb2:'#0A3D91', ti2:'#fff',
  text:`<p class="lead">A Bluetooth speaker for young children who enjoy the outdoors.</p>
    <p>The wave-shaped top holds an insert made of Powerfoyle, a solar cell material. Controls include two backlit buttons and a rotating volume knob. I rendered the speaker in three colorways.</p>`,
  hero:I('wave-hero','Three colorways','Three renders of the speaker in sand, blue and camouflage'),
  pics:[
    I('wave-sketch','Exploded sketch','Pencil drawing of the speaker parts with notes',{fit:1}),
    I('wave-ortho','Orthographic drawings','Pencil front, side and top views with dimensions',{fit:1}),
    I('wave-render','Final render','Sand colored speaker with glowing buttons',{fit:1}),
    I('wave-back','Back view','Back of the speaker with charging port',{fit:1})] },

{ id:'take-la', stack:1, kind:'graphic', name:'Take LA', tag:'Take LA logo', lines:[['TAKE','LA'],['TAKE LA']], bg:'#39D5F2', ink:'#000', photo:'img/take-final.webp', quiet:1, tb2:'#C8F000', ti2:'#000',
  text:`<p class="lead">An event logo for Take LA, a Los Angeles collective of artists and creatives.</p>
    <p>Designed with a team, in collaboration with Adele Lean. The fluid, reflective lettering represents movement, connection and the energy of Los Angeles.</p>`,
  hero:I('take-final','Final logo','Glossy iridescent lettering reading Take Los Angeles over discs and bright green and blue color'),
  pics:[I('take-first','First iteration','Earlier outline version of the Take Los Angeles logo')] },

{ id:'datafest', kind:'graphic', name:'DataFest', tag:'DataFest logo', lines:[['DATA','FEST'],['DATAFEST']], bg:'#FFC52E', ink:'#0B4F9E', tb2:'#0B4F9E', ti2:'#fff',
  text:`<p class="lead">The logo for DataFest 2023, a data competition held at UCLA.</p>
    <p>Completed as a freelance designer. I also developed a Bruin Beats logo for a design challenge.</p>`,
  side:{ cut:'cut/df.webp', bg:'#fff', box:'10% r:8% b:10% l:8%', a:'Final DataFest logo: folded blue and gold letters D and F with a circuit line' },
  pics:[I('data-its','Iterations','Sketches and earlier versions of the DataFest logo',{fit:1}),I('data-event','Displayed at the event','The logo projected in an auditorium')] },

{ id:'posters', kind:'graphic', name:'Posters', tag:'Posters', lines:[['POST','ERS'],['POSTERS']], bg:'#FBDDAE', ink:'#D22B25', photo:'img/print-futura.webp', photoBig:'img/print-wall.webp', quiet:1, tb2:'#FFD21C', ti2:'#000',
  text:`<p class="lead">Poster design for travel, sports, film and road safety.</p>
    <p>My graphic design work began at Bellarmine College Preparatory and continues at Otis. I won Bellarmine's Spring Art Contest in 2022.</p>`,
  hero:I('print-shelter','Road safety triptych, bus shelter mockup','Bus shelter at night with three yellow road safety posters'),
  pics:[
    I('print-panel','Road safety, left panel','Yellow poster reading Drivers, bikers are people, not obstacles on the road'),
    I('print-futura','Futura specimen','Black poster with the word Futura set on a diagonal'),
    [I('print-fut1','','Futura poster, earlier version in red'),I('print-fut2','','Futura poster, earlier version in black'),I('print-fut3','','Futura poster, earlier version in white')],
    I('print-ynl','You Not Lightning, film poster for Maskon','You Not Lightning poster, man looking up, in blue and yellow'),
    [I('print-ynl1','','You Not Lightning poster, photo version'),I('print-ynl2','','You Not Lightning poster, blue cutout version'),I('print-ynl3','','You Not Lightning poster, yellow title version')],
    I('print-tokyo','Travel series: Tokyo','Illustrated poster of a pagoda and red sun'),
    I('print-moscow','Moscow','Illustrated poster of Moscow'),I('print-zacatecas','Zacatecas','Illustrated poster of Zacatecas, Mexico'),I('print-vegas','Las Vegas','Illustrated poster of Las Vegas'),I('print-nyc','New York','Illustrated poster of New York City'),
    I('print-wonders','Seven wonders','Title card and seven cards, one per wonder of the modern world'),
    I('print-gameday','Football game day','Bellarmine football game day poster'),
    I('print-tradition','Contest entry, Spring Art Contest','Poster about tradition and compassion'),I('pixelfont','Pixel font exploration','Pixel letterforms inked by hand on sheets of paper'),I('print-july','4th of July','Independence Day post')] },

{ id:'mixed-media', kind:'art', name:'Mixed media', tag:'Mixed media', lines:[['MIXED','MEDIA'],['MIX','ED','MED','IA']], bg:'#0D5C86', ink:'#FFD23C', photo:'img/art-nara.webp', quiet:1, tb2:'#17324D', ti2:'#fff',
  text:`<p class="lead">Painting, drawing, furniture and sculpture.</p>
    <p>I work in acrylic, chalk pastel, charcoal, watercolor, mahogany, vinyl and sand.</p>`,
  hero:I('art-nara','Nara, acrylic','Painting of a temple in Nara with a turquoise roof'),
  pics:[
    I('art-table','Low Profile Table, mahogany','Mahogany coffee table with books and flowers'),
    I('art-starry','Starry Lot, acrylic','Night painting of a parking lot in swirling strokes'),
    I('art-galef','Galef, acrylic','Painting of a building with steps and a flagpole, beside a palm tree'),
    I('art-patchy','Patchy, chalk pastel','Green parrot'),I('art-charcoal','Untitled, charcoal','Close drawing of an eye'),
    I('art-notes','Notes of Life, watercolor','White music notes over red and orange'),
    I('art-chair','Chair Chair, vinyl stickers','Desk chair covered in stickers repeating the words back, arm and seat'),
    I('art-sand','Untitled, sand','Treble clef sculpted from sand')] }
];
