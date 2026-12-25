// Common U.S. places grouped by postal abbreviation.
const citiesByState = `AL|Birmingham,Huntsville,Mobile,Montgomery,Tuscaloosa
AK|Anchorage,Fairbanks,Juneau
AZ|Chandler,Flagstaff,Mesa,Phoenix,Scottsdale,Tempe,Tucson
AR|Bentonville,Fayetteville,Fort Smith,Little Rock
CA|Anaheim,Bakersfield,Fresno,Long Beach,Los Angeles,Oakland,Sacramento,San Diego,San Francisco,San Jose,Santa Rosa
CO|Aurora,Boulder,Colorado Springs,Denver,Fort Collins,Pueblo
CT|Bridgeport,Hartford,New Haven,Stamford
DE|Dover,Newark,Wilmington
DC|Washington
FL|Fort Lauderdale,Jacksonville,Miami,Orlando,St. Petersburg,Tallahassee,Tampa,West Palm Beach
GA|Athens,Atlanta,Augusta,Columbus,Macon,Savannah
HI|Hilo,Honolulu
ID|Boise,Idaho Falls,Meridian
IL|Aurora,Champaign,Chicago,Joliet,Naperville,Peoria,Rockford,Springfield
IN|Bloomington,Evansville,Fort Wayne,Indianapolis,South Bend
IA|Ames,Cedar Rapids,Davenport,Des Moines,Iowa City,Sioux City
KS|Kansas City,Lawrence,Overland Park,Topeka,Wichita
KY|Bowling Green,Frankfort,Lexington,Louisville
LA|Baton Rouge,Lafayette,New Orleans,Shreveport
ME|Augusta,Bangor,Portland
MD|Annapolis,Baltimore,Frederick,Rockville
MA|Boston,Cambridge,Springfield,Worcester
MI|Ann Arbor,Detroit,Flint,Grand Rapids,Lansing
MN|Duluth,Minneapolis,Rochester,St. Paul
MS|Biloxi,Gulfport,Jackson,Tupelo
MO|Columbia,Jefferson City,Kansas City,Springfield,St. Louis
MT|Billings,Bozeman,Helena,Missoula
NE|Grand Island,Lincoln,Omaha
NV|Carson City,Henderson,Las Vegas,Reno
NH|Concord,Manchester,Nashua,Portsmouth
NJ|Atlantic City,Jersey City,Newark,Trenton
NM|Albuquerque,Las Cruces,Santa Fe
NY|Albany,Buffalo,New York,Rochester,Syracuse,Yonkers
NC|Asheville,Charlotte,Durham,Greensboro,Raleigh,Wilmington,Winston-Salem
ND|Bismarck,Fargo,Grand Forks
OH|Akron,Cincinnati,Cleveland,Columbus,Dayton,Toledo
OK|Broken Arrow,Norman,Oklahoma City,Tulsa
OR|Bend,Eugene,Portland,Salem
PA|Allentown,Erie,Harrisburg,Philadelphia,Pittsburgh,Scranton
RI|Cranston,Newport,Providence
SC|Charleston,Columbia,Greenville,Myrtle Beach
SD|Pierre,Rapid City,Sioux Falls
TN|Chattanooga,Knoxville,Memphis,Nashville
TX|Arlington,Austin,Corpus Christi,Dallas,El Paso,Fort Worth,Houston,Lubbock,Plano,San Antonio,Waco
UT|Ogden,Provo,Salt Lake City,St. George
VT|Burlington,Montpelier,Rutland
VA|Alexandria,Charlottesville,Norfolk,Richmond,Roanoke,Virginia Beach
WA|Bellevue,Olympia,Seattle,Spokane,Tacoma,Vancouver
WV|Charleston,Huntington,Morgantown
WI|Appleton,Green Bay,Madison,Milwaukee
WY|Casper,Cheyenne,Laramie`;

const citySuggestions = document.querySelector('#project-locations');
const locations = citiesByState.split('\n').flatMap((row) => {
  const [state, cities] = row.split('|');
  return cities.split(',').map((city) => `${city}, ${state}`);
}).sort((first, second) => first.localeCompare(second));

for (const location of locations) {
  citySuggestions.append(new Option(location, location));
}
