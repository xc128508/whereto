/** Demo-only venue-area positions; NEVER copy these into verified activity coordinates.
 * Coordinates are [longitude, latitude]. Sources and approximation notes stay alongside each point.
 */
/** @type {Record<string,{coordinates:number[],status:string,source:string,note:string}>} */
export const demoMapPoints={
 'LI-001':{coordinates:[103.8515,1.30575],status:'approximate',source:'https://mapcarta.com/N4747461712',note:'Little India Arcade building location; shop unit/entrance not verified.'},
 'SE-001':{coordinates:[103.81717,1.2548],status:'approximate',source:'https://mapcarta.com/W260774258',note:'Luge venue-area building reference; exact activity entrance not verified.'},
 'CT-001':{coordinates:[103.8437,1.2826],status:'approximate',source:'https://www.leungsang.com/',note:'Approximate Smith Street area placement inferred from candidate address; not a verified shop coordinate.'},
 'KG-003':{coordinates:[103.85781,1.30202],status:'approximate',source:'https://mapcarta.com/W47134068',note:'Golden Landmark building location; workshop floor and access not verified.'},
 'CD-004':{coordinates:[103.85147,1.29026],status:'approximate',source:'https://mapcarta.com/N4759240362',note:'Gallery building location; exact City Hall observation point not verified.'},
};
export function mappedActivities(items){return items.filter(a=>{const p=demoMapPoints[a.id];return p&&p.coordinates.length===2&&p.coordinates.every(Number.isFinite)});}
