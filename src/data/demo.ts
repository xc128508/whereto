import henna from '../../content/activities/LI-001.json';
import luge from '../../content/activities/SE-001.json';
import food from '../../content/activities/CT-001.json';
import batik from '../../content/activities/KG-003.json';
import columns from '../../content/activities/CD-004.json';
import type { Activity } from '../types/activity';
export type DemoActivity = Activity & {art:'henna'|'luge'|'food'|'batik'|'columns';teaser:string};
// Explicit demo allowlist: these Pending Verification drafts must not be used as Active production content.
export const activities:DemoActivity[]=[
 {...henna,art:'henna',teaser:'A tiny canvas. A little colour. A memory to take with you.'},
 {...luge,art:'luge',teaser:'Find your adventurous side on Sentosa’s winding trails.'},
 {...food,art:'food',teaser:'Warm pastries and a little nostalgia in Chinatown.'},
 {...batik,art:'batik',teaser:'Let wax, colour and curiosity become something of your own.'},
 {...columns,art:'columns',teaser:'One grand facade. A small architectural mystery.'},
] as DemoActivity[];
export const districts=['Little India','Chinatown','Kampong Glam','Sentosa','Civic District'];
