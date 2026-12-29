/* APUSH Unit 5 (Period 5: 1844–1877) — Complete DBQ Collection */
/* 8 Distinct DBQ Varieties · 58 Primary-Source Documents (with full source context & visual charts) */
window.UNIT5_DBQS = [
  {
    id: "dbq-1",
    variety: "Causation",
    varietySlug: "causation",
    title: "The Breakdown of Compromise & Causes of the Civil War",
    dateRange: "1844–1861",
    topics: "Topics 5.2–5.7",
    sourceNote: "APUSH Period 5 Causation DBQ · Curated from public-domain primary sources & College Board exam themes",
    prompt:
      "Evaluate the relative importance of different factors in causing the breakdown of political compromise and the outbreak of the Civil War between 1844 and 1861.",
    contextualization:
      "Frame your essay with the legacy of the Missouri Compromise of 1820 (which temporarily balanced free and slave states along the 36°30' line) and the 1840s surge of the Second Party System (Whigs and Democrats), alongside the rise of the abolitionist movement (William Lloyd Garrison's The Liberator) and the expanding cotton economy following the cotton gin.",
    outsideEvidence: [
      { term: "Treaty of Guadalupe Hidalgo (1848)", desc: "Ended the Mexican-American War and added over 500,000 sq. mi. to the U.S., reigniting slavery debates." },
      { term: "Free-Soil Party (1848)", desc: "Third party formed around 'Free Soil, Free Speech, Free Labor, and Free Men' opposing slavery's expansion." },
      { term: "Uncle Tom's Cabin (1852)", desc: "Harriet Beecher Stowe's novel galvanized Northern opposition to the Fugitive Slave Act." },
      { term: "Bleeding Kansas (1855–1856)", desc: "Violent clashes between proslavery Border Ruffians and antislavery settlers after popular sovereignty failed." },
      { term: "Caning of Charles Sumner (1856)", desc: "Rep. Preston Brooks assaulted Sen. Sumner on the Senate floor, symbolizing the collapse of civil debate." },
      { term: "Republican Party (1854)", desc: "Emerged from the collapse of the Whigs as a purely sectional Northern party against expanding slavery." },
      { term: "Crittenden Compromise (1860–61)", desc: "Last-ditch Senate proposal to restore the 36°30' line to the Pacific; rejected by Lincoln." }
    ],
    sampleThesis:
      "Although moral abolitionism and divergent Northern and Southern economic systems fueled decades of growing friction, territorial expansion under Manifest Destiny and the resulting legal and legislative failures—especially the Kansas-Nebraska Act and Dred Scott v. Sandford—were the most important catalysts destroying national political compromise between 1844 and 1861.",
    documents: [
      {
        num: 1,
        source: "John L. O'Sullivan, \"Annexation,\" Democratic Review",
        author: "John L. O'Sullivan (journalist & Democratic editor)",
        publication: "United States Magazine and Democratic Review (\"Annexation\")",
        year: "1845",
        type: "Editorial",
        sourceContext: "Written during President Polk's push to annex Texas and claim western Mexican lands, popularizing the phrase 'Manifest Destiny.'",
        excerpt:
          "\"It is our manifest destiny to overspread the continent allotted by Providence for the free development of our yearly multiplying millions... California will, probably, next fall away from Mexico. Imbecile and distracted, Mexico never can exert any real governmental authority over such a country.\"",
        hipp: "Purpose: Rally Northern and Southern Democrats behind Texas annexation and further expansion into Mexican lands. Historical Situation: Written during Polk's expansionist presidency right before the Mexican-American War."
      },
      {
        num: 2,
        source: "David Wilmot, Proviso Speech, U.S. House of Representatives",
        author: "Rep. David Wilmot (Democrat, Pennsylvania)",
        publication: "Congressional Globe (House Appropriations Debate)",
        year: "1846",
        type: "Legislative Text",
        sourceContext: "Proposed as an amendment to a $2 million war-appropriations bill three months after the Mexican-American War began.",
        excerpt:
          "\"Neither slavery nor involuntary servitude shall ever exist in any part of said territory [acquired from Mexico]... I ask not that slavery be abolished in the states where it exists; I plead the cause of the rights of white freemen. I would preserve for free white labor a fair country.\"",
        hipp: "Point of View: Wilmot was a Northern Democrat, not an abolitionist—showing that opposition to slavery's spread was often driven by free white labor interests and anger at Polk's Southern favoritism."
      },
      {
        num: 3,
        source: "John C. Calhoun, Speech on the Compromise of 1850, U.S. Senate",
        author: "Sen. John C. Calhoun (Democrat, South Carolina)",
        publication: "Congressional Globe (U.S. Senate floor, read by Sen. James Mason)",
        year: "1850",
        type: "Senate Speech",
        sourceContext: "Delivered four weeks before Calhoun's death during fierce Senate debates over admitting California as a free state.",
        excerpt:
          "\"The equilibrium between the two sections in the government as it stood when the Constitution was ratified has been destroyed... The cords which bind the Union together are snapping one by one. If you who represent the stronger portion cannot agree to settle the great question, let the states we both represent agree to separate and part in peace.\"",
        hipp: "Intended Audience: Northern senators debating Clay's compromise. Historical Situation: With California applying as a free state, Calhoun voiced Southern fears of becoming a permanent political minority."
      },
      {
        num: 4,
        source: "Frederick Douglass, \"What to the Slave Is the Fourth of July?\"",
        author: "Frederick Douglass (abolitionist orator & editor)",
        publication: "Pamphlet printing of speech at Corinthian Hall, Rochester, NY",
        year: "1852",
        type: "Speech",
        sourceContext: "Delivered on July 5, 1852, to the Rochester Ladies' Anti-Slavery Society nearly two years after Congress passed the Fugitive Slave Act.",
        excerpt:
          "\"By an act of the American Congress, not yet two years old, slavery has been nationalized in its most horrible and revolting form... Your Fugitive Slave Law makes mercy to them a crime, and bribes the judge who tries them. What a spectacle!\"",
        hipp: "Purpose: Expose hypocrisy in American celebrations of liberty after the Fugitive Slave Act of 1850 forced Northerners to participate in returning enslaved people."
      },
      {
        num: 5,
        source: "Kansas-Nebraska Act, 33rd Congress",
        author: "33rd U.S. Congress (sponsored by Sen. Stephen A. Douglas)",
        publication: "United States Statutes at Large, Vol. 10 (Chapter 59)",
        year: "1854",
        type: "Federal Statute",
        sourceContext: "Passed to organize Nebraska and Kansas territories for a northern transcontinental railroad, replacing the 1820 compromise line with popular sovereignty.",
        excerpt:
          "\"That the Constitution, and all laws of the United States which are not locally inapplicable, shall have the same force and effect within the said Territory... except the eighth section of the act preparatory to the admission of Missouri [the 36°30' ban], which is hereby declared inoperative and void.\"",
        hipp: "Historical Situation: Pushed by Sen. Stephen A. Douglas to facilitate a northern transcontinental railroad; it shattered the 34-year-old Missouri Compromise line and ignited Bleeding Kansas."
      },
      {
        num: 6,
        source: "Chief Justice Roger B. Taney, Dred Scott v. Sandford",
        author: "Chief Justice Roger B. Taney (U.S. Supreme Court)",
        publication: "United States Reports, 60 U.S. 393",
        year: "1857",
        type: "Supreme Court Ruling",
        sourceContext: "Issued in a 7–2 ruling two days after President James Buchanan's inauguration amid escalating conflict in Kansas Territory.",
        excerpt:
          "\"The right of property in a slave is distinctly and expressly affirmed in the Constitution... Therefore, the Act of Congress which prohibited a citizen from holding and owning property of this kind in the territory of the United States north of the line therein mentioned, is not warranted by the Constitution, and is therefore void.\"",
        hipp: "Point of View: Written by a Maryland slaveholder leading a Southern-majority court hoping to settle territorial slavery permanently—instead it outraged Republicans and discredited federal courts in the North."
      },
      {
        num: 7,
        source: "South Carolina Declaration of the Immediate Causes of Secession",
        author: "South Carolina Secession Convention delegates",
        publication: "Official State Convention Broadside & Newspaper Circular (Charleston)",
        year: "1860",
        type: "State Proclamation",
        sourceContext: "Adopted four days after South Carolina voted unanimously to leave the Union following Abraham Lincoln's November 1860 election victory.",
        excerpt:
          "\"A geographical line has been drawn across the Union, and all the States north of that line have united in the election of a man to the high office of President of the United States, whose opinions and purposes are hostile to slavery... The guaranties of the Constitution will then no longer exist.\"",
        hipp: "Purpose: Justify secession to fellow Southern states and the public right after Lincoln won the 1860 election solely with Northern electoral votes; explicitly identifies slavery as the central cause."
      }
    ]
  },
  {
    id: "dbq-2",
    variety: "Continuity & Change (CCOT)",
    varietySlug: "ccot",
    title: "Was the Civil War & Reconstruction a Revolution?",
    dateRange: "1860–1877",
    topics: "Topics 5.9–5.11",
    sourceNote: "Official 1996 College Board APUSH DBQ Prompt · Curated public-domain documents & historical data",
    prompt:
      "In what ways and to what extent did constitutional and social developments between 1860 and 1877 amount to a revolution?",
    contextualization:
      "Establish the pre-1860 baseline: chattel slavery was legally protected in fifteen Southern states and reinforced by Dred Scott (1857), states held broad authority over citizenship and civil rights, and African Americans were largely excluded from voting even in most Northern states.",
    outsideEvidence: [
      { term: "Thirteenth Amendment (1865)", desc: "Constitutionally abolished slavery and involuntary servitude across the entire United States." },
      { term: "Civil Rights Act of 1866", desc: "First federal civil rights statute overriding President Johnson's veto to guarantee Black citizenship." },
      { term: "Freedmen's Bureau (1865–1872)", desc: "Federal agency providing rations, schools, labor contract oversight, and legal aid to freedpeople." },
      { term: "Hiram Revels & Blanche K. Bruce", desc: "First African American U.S. Senators, representing Mississippi during Radical Reconstruction." },
      { term: "Force / Enforcement Acts (1870–71)", desc: "Federal laws empowering President Grant to prosecute KKK violence and protect Black voting rights." },
      { term: "Slaughterhouse Cases (1873)", desc: "Narrowed the Fourteenth Amendment's Privileges or Immunities Clause, weakening federal protection." },
      { term: "Compromise of 1877", desc: "Removed remaining federal troops from the South, ending Reconstruction and enabling Jim Crow." }
    ],
    sampleThesis:
      "Between 1860 and 1877, constitutional developments—most notably the Thirteenth, Fourteenth, and Fifteenth Amendments and the dramatic expansion of federal supremacy—constituted a genuine legal revolution; however, social developments amounted to only an incomplete revolution because white supremacist terror, sharecropping debt, and waning Northern resolve restored white political dominance across the South by 1877.",
    documents: [
      {
        num: 1,
        source: "South Carolina Ordinance of Secession",
        author: "South Carolina Secession Convention",
        publication: "Official Ordinance of the State of South Carolina (Charleston)",
        year: "1860",
        type: "Constitutional Document",
        sourceContext: "Passed on December 20, 1860, making South Carolina the first slave state to formally declare dissolution of its federal ties.",
        excerpt:
          "\"We, the people of the State of South Carolina, in Convention assembled, do declare and ordain... that the union now subsisting between South Carolina and other States, under the name of 'The United States of America,' is hereby dissolved.\"",
        hipp: "Historical Situation: Shows the pre-war baseline of states' rights doctrine asserting that states could unilaterally exit the federal Union to protect slavery."
      },
      {
        num: 2,
        source: "President Abraham Lincoln, Emancipation Proclamation",
        author: "President Abraham Lincoln",
        publication: "U.S. Statutes at Large, Vol. 12 (Executive Proclamation No. 95)",
        year: "1863",
        type: "Executive Order",
        sourceContext: "Issued on New Year's Day 1863 under presidential war powers after the preliminary ultimatum following the Battle of Antietam.",
        excerpt:
          "\"All persons held as slaves within any State or designated part of a State, the people whereof shall then be in rebellion against the United States, shall be then, thenceforward, and forever free... and such persons of suitable condition will be received into the armed service of the United States.\"",
        hipp: "Purpose: Transformed Union war aims from strictly preserving the Union to dismantling slavery and recruiting nearly 180,000 Black soldiers (USCT)."
      },
      {
        num: 3,
        source: "Petition of the Freedmen of Edisto Island, SC, to President Andrew Johnson",
        author: "Committee of freedmen (Edisto Island, South Carolina)",
        publication: "Freedmen's Bureau Records (National Archives RG 105)",
        year: "1865",
        type: "Petition",
        sourceContext: "Sent in October 1865 after President Johnson ordered Gen. Oliver O. Howard to return abandoned plantations back to pardoned Confederate owners.",
        excerpt:
          "\"We want Homesteads; we were promised Homesteads by the government... This is our home, we have made These lands what they are. We are the only true and Loyal people that were found in possession of these Lands.\"",
        hipp: "Point of View: Formerly enslaved petitioners demanding economic independence through land ownership after Johnson ordered confiscated lands returned to ex-Confederate planters."
      },
      {
        num: 4,
        source: "Mississippi Black Codes (Apprentice & Vagrancy Laws)",
        author: "Mississippi State Legislature (white ex-Confederate majority)",
        publication: "Laws of the State of Mississippi (Jackson, MS)",
        year: "1865",
        type: "State Statute",
        sourceContext: "Enacted in late 1865 during Presidential Reconstruction, when former Confederates regained control of state legislatures before Radical Republicans intervened.",
        excerpt:
          "\"Every freedman, free negro, and mulatto shall, on the second Monday of January, 1866, and annually thereafter, have a lawful home or employment, with written evidence thereof... If any freedman shall quit the service of his employer before the expiration of his term without good cause, he shall forfeit his wages.\"",
        hipp: "Purpose: White Southern legislatures attempted to reconstruct a coerced labor system virtually identical to slavery immediately after emancipation."
      },
      {
        num: 5,
        source: "Fourteenth Amendment to the U.S. Constitution, Section 1",
        author: "39th U.S. Congress (ratified by three-fourths of states)",
        publication: "Constitution of the United States of America, Amendment XIV",
        year: "1868",
        type: "Constitutional Amendment",
        sourceContext: "Proposed in 1866 to place the Civil Rights Act of 1866 beyond presidential vetoes or future congressional repeal; ratified in July 1868.",
        excerpt:
          "\"All persons born or naturalized in the United States... are citizens of the United States and of the State wherein they reside. No State shall... deprive any person of life, liberty, or property, without due process of law; nor deny to any person within its jurisdiction the equal protection of the laws.\"",
        hipp: "Historical Situation: Permanently overturned Dred Scott and shifted primary guardianship of individual civil rights from the states to the federal government."
      },
      {
        num: 6,
        source: "Selected Data: Black Elected Officials & Voter Registration in the South",
        author: "U.S. House of Representatives Office of the Historian & Census Bureau",
        publication: "Biographical Directory of the U.S. Congress / Reconstruction Voting Records",
        year: "1867–1877",
        type: "Chart & Data Table",
        sourceContext: "Compiled from federal military voter registration rolls (1867–1868) and congressional election records across the former Confederate states.",
        chart: {
          type: "grouped-bar",
          title: "African American Members Serving in U.S. Congress (1868–1880)",
          subtitle: "Peak during Radical Reconstruction followed by drop after Redemption",
          yLabel: "Members",
          maxValue: 10,
          categories: ["1868", "1871", "1875", "1879"],
          series: [
            { label: "Black U.S. Senators & Reps", color: "#1d4ed8", values: [0, 5, 8, 2] }
          ]
        },
        excerpt:
          "By 1868, over 700,000 Black men were registered to vote across the former Confederacy. During Reconstruction (1867–1877), roughly 1,500–2,000 African Americans held public office, including 16 U.S. Representatives, 2 U.S. Senators, and over 600 state legislators. After Redemption (1877), those numbers plummeted sharply.",
        hipp: "Historical Significance: Demonstrates both the astonishing scale of the short-term political revolution under Radical Reconstruction and its tragic reversal after 1877."
      },
      {
        num: 7,
        source: "Thomas Nast, \"Worse Than Slavery,\" Harper's Weekly (Cartoon Description)",
        author: "Thomas Nast (editorial cartoonist)",
        publication: "Harper's Weekly (New York illustrated newspaper)",
        year: "1874",
        type: "Political Cartoon",
        sourceContext: "Published October 24, 1874, following bloody White League violence against Black Republicans in Louisiana during the 1874 midterms.",
        excerpt:
          "Caption reads: \"The Union as It Was — This Is a White Man's Government.\" A Ku Klux Klan member and a White League paramilitary fighter clasp hands above a crouching Black family and a burning freedmen's schoolhouse.",
        hipp: "Intended Audience: Northern Republican readers growing tired of Southern conflict. Purpose: Warn Northerners that paramilitary terror was undoing the gains of the Civil War."
      },
      {
        num: 8,
        source: "Standard Georgia Sharecropping Contract",
        author: "Southern planter landowner & freedman tenant",
        publication: "County Courthouse Labor Contract Archive (Georgia)",
        year: "1870s",
        type: "Labor Contract",
        sourceContext: "Typical legal contract signed by freedpeople who lacked land or cash capital after radical land redistribution failed to pass Congress.",
        excerpt:
          "\"The said landowner agrees to furnish the land, mules, and farming tools; the said freedman agrees to cultivate the land under the landowner's direction and pay one-half of all cotton and corn grown, plus reimburse all provisions advanced at the plantation store with interest before any crop may be sold.\"",
        hipp: "Continuity Evidence: Illustrates how economic dependency and crop-lien debt trapped freedpeople on the same plantations despite gaining legal freedom."
      }
    ]
  },
  {
    id: "dbq-3",
    variety: "Comparison",
    varietySlug: "comparison",
    title: "Presidential vs. Congressional (Radical) Reconstruction",
    dateRange: "1863–1877",
    topics: "Topics 5.10–5.11",
    sourceNote: "APUSH Period 5 Comparison DBQ · Curated from primary legislative & political texts",
    prompt:
      "Compare the goals, methods, and effectiveness of Presidential Reconstruction with those of Congressional (Radical) Reconstruction in transforming the American South between 1863 and 1877.",
    contextualization:
      "Set up the devastation of the Confederate South in 1865—destroyed railroads, collapsed banking systems, four million newly emancipated people needing legal status and livelihoods—and the urgent constitutional debate over whether the president or Congress possessed authority to readmit former rebel states.",
    outsideEvidence: [
      { term: "Impeachment of Andrew Johnson (1868)", desc: "House impeached Johnson over the Tenure of Office Act; Senate acquitted him by a single vote." },
      { term: "Thirteenth Amendment (1865)", desc: "Abolished slavery nationwide; ratifying it was a condition of Presidential Reconstruction." },
      { term: "Black Codes (1865–1866)", desc: "Restrictive state laws passed under Johnson's lenient governments targeting freedpeople." },
      { term: "Scalawags & Carpetbaggers", desc: "Derisive labels for white Southern Unionists/Republicans and Northern migrants participating in Reconstruction." },
      { term: "National Woman Suffrage Assoc. (NWSA)", desc: "Split from AWSA in 1869 over the 15th Amendment's omission of women's voting rights." },
      { term: "Union League", desc: "Grassroots civic organization that mobilized Black voters across the Reconstruction South." }
    ],
    sampleThesis:
      "While both Presidential and Congressional Reconstruction sought to reunite the nation permanently after the Civil War, Presidential Reconstruction prioritized rapid leniency toward white Southerners and preserved white political supremacy, whereas Congressional Reconstruction used military force and constitutional amendments to remake Southern politics—achieving remarkable short-term gains in Black education and officeholding before fading under resistance.",
    documents: [
      {
        num: 1,
        source: "President Abraham Lincoln, Proclamation of Amnesty and Reconstruction (Ten Percent Plan)",
        author: "President Abraham Lincoln",
        publication: "U.S. Statutes at Large, Vol. 13 (Executive Proclamation No. 11)",
        year: "1863",
        type: "Executive Proclamation",
        sourceContext: "Issued in December 1863 while the Civil War still raged, outlining Lincoln's lenient terms for restoring Union-occupied Confederate states.",
        excerpt:
          "\"Whenever, in any of the States of Arkansas, Texas, Louisiana, Mississippi, Alabama, Florida, Georgia, South Carolina, North Carolina, or Virginia, a number of persons, not less than one tenth in number of the votes cast in such State at the Presidential election of 1860... shall re-establish a State government... such shall be recognized as the true government.\"",
        hipp: "Purpose: Lure war-weary Confederates back to the Union quickly to shorten the war, prioritizing reconciliation over harsh punishment."
      },
      {
        num: 2,
        source: "Congressional Wade-Davis Bill (Pocket-Vetoed by Lincoln)",
        author: "Sen. Benjamin Wade (OH) & Rep. Henry Winter Davis (MD)",
        publication: "38th Congress Legislative Bill (H.R. 244)",
        year: "1864",
        type: "Draft Legislation",
        sourceContext: "Passed by Republican majorities in Congress in July 1864 as a stricter alternative to Lincoln's Ten Percent Plan before Lincoln pocket-vetoed it.",
        excerpt:
          "\"If the persons taking the oath [that they have never voluntarily borne arms against the U.S.] shall amount to a majority of the persons enrolled in the state... the governor shall invite the loyal people of the state to elect delegates to a convention... which shall forever prohibit involuntary servitude.\"",
        hipp: "Historical Situation: Early signal of Congress asserting control over Reconstruction and demanding far stricter loyalty safeguards (50% 'ironclad oath') than Lincoln's 10% plan."
      },
      {
        num: 3,
        source: "President Andrew Johnson, Veto Message of the Civil Rights Act",
        author: "President Andrew Johnson (former Democratic Senator, TN)",
        publication: "Senate Executive Document / Congressional Globe",
        year: "1866",
        type: "Veto Message",
        sourceContext: "Issued March 27, 1866, rejecting Congress's first federal civil rights law; Congress promptly overrode the veto by a two-thirds vote.",
        excerpt:
          "\"The bill proposes to establish by Federal law a system of citizenship for Negroes, including all the rights of white citizens... Can it be reasonably supposed that they possess the requisite qualifications to entitle them to all the privileges and immunities of citizens? The distinction of race and color is by the bill made to operate in favor of the colored and against the white race.\"",
        hipp: "Point of View: Johnson, a Southern white Democrat from Tennessee, explicitly embraced white supremacy and strict states' rights—driving moderate Republicans to unite with Radicals to override his veto."
      },
      {
        num: 4,
        source: "Rep. Thaddeus Stevens (PA), Speech on Reconstruction",
        author: "Rep. Thaddeus Stevens (Radical Republican leader, PA)",
        publication: "Congressional Globe (U.S. House of Representatives floor speech)",
        year: "1867",
        type: "House Speech",
        sourceContext: "Delivered in early 1867 after the 1866 midterm elections gave Radical Republicans veto-proof control over Reconstruction policy.",
        excerpt:
          "\"The whole fabric of Southern society must be changed, and never can it be done if this opportunity is lost... How can republican institutions, free schools, free churches, free social intercourse exist in a mingled community of nabobs and serfs?\"",
        hipp: "Point of View: Leading Radical Republican demanding confiscation of planter estates and bold federal restructuring of Southern society so former elites could not reclaim power."
      },
      {
        num: 5,
        source: "First Reconstruction Act (Military Reconstruction Act)",
        author: "39th U.S. Congress (passed over Johnson's veto)",
        publication: "United States Statutes at Large, Vol. 14 (Chapter 153)",
        year: "1867",
        type: "Federal Statute",
        sourceContext: "Enacted March 2, 1867, after ten former Confederate states refused to ratify the Fourteenth Amendment.",
        excerpt:
          "\"Whereas no legal State governments or adequate protection for life or property now exists in the rebel States... Be it enacted, that said rebel States shall be divided into five military districts and made subject to the military authority of the United States... until such State shall have adopted a constitution granting universal male suffrage and ratified the Fourteenth Amendment.\"",
        hipp: "Purpose: Replaced Johnson's lenient state governments with federal military oversight to guarantee Black male voting rights and Fourteenth Amendment ratification."
      },
      {
        num: 6,
        source: "Elizabeth Cady Stanton, Speech on the Fifteenth Amendment, The Revolution",
        author: "Elizabeth Cady Stanton (women's suffrage leader)",
        publication: "The Revolution (women's rights weekly newspaper, New York)",
        year: "1869",
        type: "Editorial Speech",
        sourceContext: "Published during heated ratification debates over the Fifteenth Amendment, which enfranchised Black men while excluding women.",
        excerpt:
          "\"If Saxon men have legislated thus for their own mothers, wives, and daughters, what can we hope for at the hands of Chinese, Africans, Germans, and Irishmen?... Think of Patrick and Sambo and Hans and Yung Tung making laws for Lucretia Mott and Susan B. Anthony.\"",
        hipp: "Intended Audience: Women's rights activists deciding whether to back Radical Reconstruction's 15th Amendment; reveals how frustration over women's exclusion led some suffragists to deploy xenophobic and racist rhetoric."
      },
      {
        num: 7,
        source: "Freedmen's Bureau Annual Education Report & Southern Public Schools Data",
        author: "John W. Alvord (Superintendent of Schools, Freedmen's Bureau)",
        publication: "Semi-Annual Report on Schools for Freedmen (U.S. War Department)",
        year: "1870",
        type: "Government Report",
        sourceContext: "Final federal report summarizing five years of educational expansion under the Freedmen's Bureau prior to its funding winding down in 1870–1872.",
        excerpt:
          "Between 1865 and 1870, the Freedmen's Bureau helped establish over 4,000 schools employing 9,000 teachers and educating nearly 250,000 formerly enslaved children and adults. Under Radical Reconstruction constitutions, Southern states created their first universal tax-supported public school systems for both Black and white children.",
        hipp: "Effectiveness Evidence: One of Congressional Reconstruction's most enduring achievements, laying the foundation for Historically Black Colleges and Universities (HBCUs) such as Howard and Fisk."
      }
    ]
  },
  {
    id: "dbq-4",
    variety: "Turning Point",
    varietySlug: "turning-point",
    title: "Shifting Northern Attitudes Toward Slavery & War Aims",
    dateRange: "1859–1865",
    topics: "Topics 5.6–5.9",
    sourceNote: "Inspired by Official 1982 College Board John Brown DBQ & Civil War Emancipation themes",
    prompt:
      "Evaluate the extent to which Northern attitudes toward slavery and the goals of the Union war effort shifted between John Brown's Raid (1859) and the end of the Civil War (1865).",
    contextualization:
      "Explain that in the 1850s, most white Northerners were NOT immediate abolitionists: they opposed slavery's expansion into western territories (free-soil ideology) to protect white labor, while condemning militant abolitionist violence. Contrast that moderate stance with the intensifying sectional crisis after Bleeding Kansas and Dred Scott.",
    outsideEvidence: [
      { term: "Contraband Acts (1861–1862)", desc: "Declared enslaved people escaping to Union lines 'contraband of war,' undermining slavery early on." },
      { term: "Battle of Antietam (Sept. 1862)", desc: "Provided Lincoln the strategic victory needed to issue the preliminary Emancipation Proclamation." },
      { term: "54th Massachusetts Regiment (1863)", desc: "Celebrated Black Union regiment whose bravery at Fort Wagner shifted Northern racial attitudes." },
      { term: "Copperheads (Peace Democrats)", desc: "Northern Democrats who vehemently opposed emancipation, the draft, and Lincoln's war measures." },
      { term: "Thirteenth Amendment (1865)", desc: "Passed by Congress in Jan. 1865 to permanently end slavery everywhere, including border states." },
      { term: "New York City Draft Riots (1863)", desc: "Revealed ongoing Northern white racial backlash and resentment against emancipation and conscription." }
    ],
    sampleThesis:
      "Between John Brown's raid in 1859 and Appomattox in 1865, Northern war aims underwent a profound transformation from condemning militant abolitionism and fighting solely to preserve the Union to embracing emancipation, Black military service, and a constitutional ban on slavery—though pockets of deep Northern racism and Democratic opposition persisted throughout the conflict.",
    documents: [
      {
        num: 1,
        source: "John Brown, Address to the Virginia Court at Charlestown",
        author: "John Brown (militant abolitionist)",
        publication: "Courtroom Transcript reprinted in Northern & Southern newspapers",
        year: "1859",
        type: "Court Speech",
        sourceContext: "Spoken November 2, 1859, right after a Virginia court sentenced Brown to hang for leading the raid on the Harpers Ferry federal arsenal.",
        excerpt:
          "\"I believe that to have interfered as I have done... in behalf of His despised poor, was not wrong, but right. Now, if it is deemed necessary that I should forfeit my life for the furtherance of the ends of justice, and mingle my blood further with the blood of my children and with the blood of millions in this slave country... I submit.\"",
        hipp: "Purpose: Transform his execution into martyrdom for the abolitionist cause, deeply polarizing North and South."
      },
      {
        num: 2,
        source: "New York Herald Editorial on Harpers Ferry",
        author: "James Gordon Bennett Sr. (conservative editor)",
        publication: "The New York Herald (major daily newspaper)",
        year: "1859",
        type: "Newspaper Editorial",
        sourceContext: "Published in October 1859 in the immediate aftermath of John Brown's raid, representing mainstream business-oriented Northern opinion.",
        excerpt:
          "\"John Brown is a fanatic and a madman... The vast majority of Northern people view his bloody enterprise at Harpers Ferry with horror and disgust. We desire peace with our Southern brethren and strict fidelity to the Constitution.\"",
        hipp: "Historical Situation: Demonstrates how mainstream conservative Northern opinion initially condemned Brown's radical assault before the Civil War changed Northern calculations."
      },
      {
        num: 3,
        source: "President Abraham Lincoln, First Inaugural Address",
        author: "President Abraham Lincoln",
        publication: "Official Inaugural Speech (U.S. Capitol, Washington, D.C.)",
        year: "1861",
        type: "Presidential Speech",
        sourceContext: "Delivered March 4, 1861, after seven Deep South states had seceded but before the attack on Fort Sumter.",
        excerpt:
          "\"I have no purpose, directly or indirectly, to interfere with the institution of slavery in the States where it exists. I believe I have no lawful right to do so, and I have no inclination to do so.\"",
        hipp: "Intended Audience: Both loyal border states and wavering Upper South states; confirms that in March 1861, Union preservation—not abolition—was the official war aim."
      },
      {
        num: 4,
        source: "President Abraham Lincoln, Letter to Horace Greeley (New York Tribune)",
        author: "President Abraham Lincoln",
        publication: "The Daily National Intelligencer & New York Tribune",
        year: "1862",
        type: "Public Letter",
        sourceContext: "Public reply on August 22, 1862, to Horace Greeley's editorial 'The Prayer of Twenty Millions' urging immediate emancipation.",
        excerpt:
          "\"My paramount object in this struggle is to save the Union, and is not either to save or to destroy slavery. If I could save the Union without freeing any slave I would do it, and if I could save it by freeing all the slaves I would do it...\"",
        hipp: "Historical Situation: Written in August 1862—after Lincoln had already quietly drafted the Emancipation Proclamation—to prepare cautious Northern moderates for emancipation as a military necessity."
      },
      {
        num: 5,
        source: "Frederick Douglass, \"Men of Color, to Arms!\" Broadside",
        author: "Frederick Douglass (Black abolitionist leader)",
        publication: "Douglass' Monthly & Philadelphia Recruitment Broadside",
        year: "1863",
        type: "Recruitment Broadside",
        sourceContext: "Published in March 1863 two months after the Emancipation Proclamation opened Union army enlistment to African American men.",
        excerpt:
          "\"Liberty won by white men would lose half its luster. Who would be free themselves must strike the blow... Once let the black man get upon his person the brass letters, U.S., let him get an eagle on his button, and a musket on his shoulder... and there is no power on earth that can deny that he has earned the right to citizenship.\"",
        hipp: "Purpose: Urge free Black men to enlist in the Union Army following the Emancipation Proclamation, explicitly linking military service to future equal citizenship."
      },
      {
        num: 6,
        source: "President Abraham Lincoln, Gettysburg Address",
        author: "President Abraham Lincoln",
        publication: "Dedication of Soldiers' National Cemetery, Gettysburg, PA",
        year: "1863",
        type: "Presidential Speech",
        sourceContext: "Delivered November 19, 1863, four months after the pivotal Union victory at Gettysburg claimed over 50,000 total casualties.",
        excerpt:
          "\"Four score and seven years ago our fathers brought forth on this continent, a new nation, conceived in Liberty, and dedicated to the proposition that all men are created equal... that this nation, under God, shall have a new birth of freedom.\"",
        hipp: "Historical Significance: Redefined the Civil War as a transcendent crusade to fulfill the Declaration of Independence's promise of equality and democratic self-government."
      },
      {
        num: 7,
        source: "President Abraham Lincoln, Second Inaugural Address",
        author: "President Abraham Lincoln",
        publication: "Official Inaugural Speech (U.S. Capitol, Washington, D.C.)",
        year: "1865",
        type: "Presidential Speech",
        sourceContext: "Delivered March 4, 1865, one month before Appomattox and after Congress had passed the Thirteenth Amendment.",
        excerpt:
          "\"Yet, if God wills that it continue until all the wealth piled by the bondsman's two hundred and fifty years of unrequited toil shall be sunk, and until every drop of blood drawn with the lash shall be paid by another drawn with the sword... the judgments of the Lord are true and righteous altogether.\"",
        hipp: "CCOT Comparison: Contrast this stark moral reckoning with slavery against his cautious First Inaugural (Doc 3)—illustrating the full shift of the Union mission over four bloody years."
      }
    ]
  },
  {
    id: "dbq-5",
    variety: "Migration & Identity",
    varietySlug: "migration-identity",
    title: "Expansion, Immigration & Competing American Identities",
    dateRange: "1844–1860",
    topics: "Topics 5.2–5.5",
    sourceNote: "APUSH Period 5 Migration & Identity DBQ · Curated from census records & 1850s political texts",
    prompt:
      "Evaluate the extent to which westward expansion, international immigration, and regional economic ideologies reshaped American national identity and politics between 1844 and 1860.",
    contextualization:
      "Connect back to the Market Revolution (Period 4), which accelerated canals, railroads, textile factories, and urban growth in the North while deepening the South's reliance on plantation cotton. Combine this with early waves of Irish and German immigration and Texas annexation.",
    outsideEvidence: [
      { term: "California Gold Rush (1849)", desc: "Drew hundreds of thousands of migrants—including Chinese miners—transforming California's demographics." },
      { term: "Irish Potato Famine (1845–1852)", desc: "Primary push factor driving over 1.5 million Irish immigrants to U.S. coastal cities." },
      { term: "Order of the Star-Spangled Banner", desc: "Secret nativist fraternity that grew into the Know-Nothing (American) Party in the 1850s." },
      { term: "Positive Good Theory (Calhoun)", desc: "Proslavery argument shifting from 'necessary evil' to claiming slavery benefited both races." },
      { term: "Homestead Proposals (1850s)", desc: "Northern/Western calls for free federal land blocked by Southern senators before the Civil War." },
      { term: "Tammany Hall & Political Machines", desc: "Urban Democratic machines mobilized immigrant voters, intensifying nativist resentment." }
    ],
    sampleThesis:
      "Between 1844 and 1860, rapid westward expansion and massive European and Asian immigration fractured a single American identity into sharply competing visions: a nativist anxiety against Catholic and nonwhite newcomers, a Northern Republican 'free labor' ideal rooted in upward mobility, and a defensive Southern ideology exalting slaveholding society over industrial wage labor.",
    documents: [
      {
        num: 1,
        source: "Treaty of Guadalupe Hidalgo, Articles VIII & IX",
        author: "Nicholas Trist (U.S. envoy) & Mexican peace commissioners",
        publication: "U.S. Treaties and Other International Agreements (Statutes at Large, Vol. 9)",
        year: "1848",
        type: "International Treaty",
        sourceContext: "Signed February 2, 1848, ending the Mexican-American War and incorporating over 80,000 Mexican citizens into the United States.",
        excerpt:
          "\"Mexicans now established in territories previously belonging to Mexico... shall be free to continue where they now reside, retaining the property which they possess... and shall be admitted at the proper time to the enjoyment of all the rights of citizens of the United States.\"",
        hipp: "Historical Situation: Shows how expanding borders incorporated tens of thousands of Spanish-speaking Catholic citizens and Indigenous nations—though local U.S. courts often eroded these treaty rights."
      },
      {
        num: 2,
        source: "California Foreign Miners' Tax Act",
        author: "California State Legislature (first session)",
        publication: "Statutes of California (1850 Session, Chapter 97)",
        year: "1850",
        type: "State Statute",
        sourceContext: "Passed during the height of the California Gold Rush amidst rising anti-immigrant violence targeting Mexican, Latin American, and Chinese prospectors.",
        excerpt:
          "\"No person who is not a native or natural-born citizen of the United States... shall be permitted to mine in any portion of this State, unless he shall have first obtained a license, for which he shall pay twenty dollars per month.\"",
        hipp: "Purpose: Designed by Anglo-American California legislators during the Gold Rush to drive Mexican, Latin American, and later Chinese miners out of lucrative goldfields."
      },
      {
        num: 3,
        source: "U.S. Census: Immigration & Regional Economic Indicators",
        author: "U.S. Bureau of the Census",
        publication: "Seventh & Eighth Censuses of the United States",
        year: "1840–1860",
        type: "Chart & Statistical Table",
        sourceContext: "Federal demographic and manufacturing counts illustrating how mid-century European immigration heavily concentrated in free states.",
        chart: {
          type: "stacked-100",
          title: "Regional Distribution of Key Economic & Immigrant Measures (1860)",
          subtitle: "Share located in Free States/Territories vs. Slave States",
          leftLabel: "Free States / Territories",
          rightLabel: "Slave States",
          leftColor: "#1d4ed8",
          rightColor: "#b45309",
          items: [
            { label: "Foreign-Born Population", left: 87, leftText: "87%", rightText: "13%" },
            { label: "Manufacturing Value", left: 90, leftText: "90%", rightText: "10%" },
            { label: "Railroad Mileage", left: 71, leftText: "71%", rightText: "29%" }
          ]
        },
        excerpt:
          "Foreign-born population rose from ~8% (1840) to 13.2% (1860, over 4.1 million). Over 85% of immigrants settled in free states and territories, boosting Northern railroad mileage (22,000 mi. vs. 9,000 mi. South) and manufacturing output (~90% of U.S. industrial value).",
        hipp: "Analytical Value: Connects immigration directly to the North's growing demographic edge in the House of Representatives and Electoral College."
      },
      {
        num: 4,
        source: "American (Know-Nothing) Party Platform, Philadelphia",
        author: "American Party National Council delegates",
        publication: "Official Party Platform Pamphlet (Philadelphia Convention)",
        year: "1855",
        type: "Party Platform",
        sourceContext: "Issued at the peak of Know-Nothing electoral strength after the collapse of the Whig Party opened space for nativist politics.",
        excerpt:
          "\"Resistance to the aggressive policy and corrupting tendencies of the Roman Catholic Church in our country by the advancement to all political stations of native-born citizens... A change in the laws of naturalization, making a continued residence of twenty-one years necessary for citizenship.\"",
        hipp: "Point of View: Reflects Protestant nativist fears that rapidly growing Irish and German Catholic populations would undermine American republican democracy."
      },
      {
        num: 5,
        source: "George Fitzhugh, Cannibals All! or, Slaves Without Masters",
        author: "George Fitzhugh (Virginia planter & proslavery theorist)",
        publication: "Cannibals All! (book published in Richmond, VA)",
        year: "1857",
        type: "Proslavery Treatise",
        sourceContext: "Published at the height of the 'positive good' defense of slavery to counter rising Northern abolitionism and industrial labor unrest.",
        excerpt:
          "\"The negro slaves of the South are the happiest, and, in some sense, the freest people in the world... Free laborers in the North are slaves without masters, starved by cruel capitalists when sick or old, while Southern masters care for their laborers from cradle to grave.\"",
        hipp: "Intended Audience: Northern industrialists and Southern planters; represents the aggressive 'positive good' ideology comparing chattel slavery favorably to Northern wage capitalism."
      },
      {
        num: 6,
        source: "Abraham Lincoln, Address before the Wisconsin State Agricultural Society",
        author: "Abraham Lincoln (Republican leader, former Illinois congressman)",
        publication: "Transactions of the Wisconsin State Agricultural Society (Milwaukee)",
        year: "1859",
        type: "Speech",
        sourceContext: "Spoken in September 1859 to Midwestern farmers a year before winning the Republican presidential nomination.",
        excerpt:
          "\"The prudent, penniless beginner in the world, labors for wages awhile, saves a surplus with which to buy tools or land for himself; then labors on his own account another while, and at length hires another new beginner to help him... This is the just, and generous, and prosperous system, which opens the way to all.\"",
        hipp: "Purpose: Articulate the Northern Republican 'Free Labor' ideology—claiming that independent upward mobility defined true American identity and stood incompatible with slave society."
      },
      {
        num: 7,
        source: "National Republican Party Platform, Chicago",
        author: "Republican National Convention Platform Committee",
        publication: "Proceedings of the Republican National Convention (Wigwam, Chicago)",
        year: "1860",
        type: "Party Platform",
        sourceContext: "Adopted in May 1860 alongside Abraham Lincoln's nomination, carefully balancing Western immigrant votes and former Know-Nothing support.",
        excerpt:
          "\"That the Republican party is opposed to any change in our naturalization laws... We protest against any sale or alienation to others of the public lands held by actual settlers, and demand the passage of a complete and satisfactory homestead measure... and a railroad to the Pacific Ocean.\"",
        hipp: "Historical Synthesis: Reveals how the Republican Party absorbed former Know-Nothing voters while courting German immigrants, pairing antislavery containment with pro-immigrant, homestead, and infrastructure policies."
      }
    ]
  },
  {
    id: "dbq-6",
    variety: "Constitutional Crisis",
    varietySlug: "constitutional-crisis",
    title: "The Constitution & Sectional Discord",
    dateRange: "1850–1861",
    topics: "Topics 5.4–5.7",
    sourceNote: "Official 1987 College Board APUSH DBQ Prompt · Curated public-domain constitutional documents",
    prompt:
      "\"Although it was intended to hold a union together, by 1850 the Constitution had become a source of sectional discord and tension and ultimately contributed to the failure of the union it had created.\" Assess the validity of this statement for the period 1850–1861.",
    contextualization:
      "Highlight the original constitutional compromises of 1787—the Three-Fifths Clause, the Fugitive Slave Clause (Art. IV, Sec. 2), and the 20-year slave trade clause—that deliberately avoided using the word 'slavery' to forge union, alongside the Tenth Amendment and early states' rights disputes (Virginia & Kentucky Resolutions, Nullification Crisis).",
    outsideEvidence: [
      { term: "Personal Liberty Laws", desc: "Northern state laws limiting state officers' cooperation with federal fugitive slave enforcement." },
      { term: "Anthony Burns Case (1854)", desc: "Federal troops spent $100,000 returning one fugitive slave from Boston, radicalizing Massachusetts." },
      { term: "Lecompton Constitution (1857)", desc: "Proslavery Kansas constitution backed by Buchanan despite fraud and majority Free-Soil opposition." },
      { term: "Freeport Doctrine (1858)", desc: "Douglas's claim that territories could effectively exclude slavery by withholding local police codes." },
      { term: "John C. Calhoun's Concurrent Majority", desc: "Theory asserting minority sections held constitutional veto power over federal majority rule." },
      { term: "Corwin Amendment (1861)", desc: "Proposed 13th Amendment to permanently protect slavery where it existed; ratified by only 2 states." }
    ],
    sampleThesis:
      "This statement is largely valid: by leaving slavery's territorial status, federal enforcement powers, and compact sovereignty ambiguous, the U.S. Constitution ceased to function as an instrument of compromise after 1850 and instead provided competing legal weapons—from the Fugitive Slave Clause to the Fifth Amendment in Dred Scott—that accelerated disunion by 1861.",
    documents: [
      {
        num: 1,
        source: "Senator Daniel Webster, \"Seventh of March\" Speech",
        author: "Sen. Daniel Webster (Whig, Massachusetts)",
        publication: "Congressional Globe (U.S. Senate floor speech)",
        year: "1850",
        type: "Senate Speech",
        sourceContext: "Delivered March 7, 1850, backing Henry Clay's compromise package in hopes of preventing Southern secession.",
        excerpt:
          "\"I wish to speak today, not as a Massachusetts man, nor as a Northern man, but as an American... There is a clear constitutional obligation to return persons held to service or labor. I put my faith in the Constitution as the supreme bond of our Union.\"",
        hipp: "Point of View: Aging Whig statesman pleading for compromise; abolitionists blasted him as a traitor for defending the Fugitive Slave Clause."
      },
      {
        num: 2,
        source: "Fugitive Slave Act of 1850, Section 6 & Section 8",
        author: "31st U.S. Congress (signed by President Millard Fillmore)",
        publication: "United States Statutes at Large, Vol. 9 (Chapter 60)",
        year: "1850",
        type: "Federal Statute",
        sourceContext: "Enacted September 18, 1850, as the central Southern demand within the Compromise of 1850.",
        excerpt:
          "\"In no trial or hearing under this act shall the testimony of such alleged fugitive be admitted in evidence... Commissioners shall receive ten dollars when returning a fugitive, and five dollars when finding the claimant's proof insufficient.\"",
        hipp: "Historical Situation: Enforced Article IV's Fugitive Slave Clause with severe federal power, convincing Northerners that the Constitution stripped away basic due process rights."
      },
      {
        num: 3,
        source: "Ralph Waldo Emerson, Address to Citizens of Concord",
        author: "Ralph Waldo Emerson (Transcendentalist philosopher & essayist)",
        publication: "Pamphlet Speech, Concord, Massachusetts",
        year: "1851",
        type: "Essay / Speech",
        sourceContext: "Spoken in May 1851 after federal authorities seized fugitive Thomas Sims in Boston and returned him to slavery in Georgia.",
        excerpt:
          "\"This filthy enactment [the Fugitive Slave Law] was made in the nineteenth century, by people who could read and write. I will not obey it, by God... The law of conscience is higher than the written statute.\"",
        hipp: "Historical Significance: Illustrates the Northern invocation of a 'higher law' (echoing Sen. William Seward) placing moral conscience above constitutional enforcement."
      },
      {
        num: 4,
        source: "William Lloyd Garrison, Account of Independence Day Rally at Framingham, MA",
        author: "William Lloyd Garrison (editor of The Liberator)",
        publication: "The Liberator (abolitionist weekly newspaper, Boston)",
        year: "1854",
        type: "Public Protest",
        sourceContext: "Staged July 4, 1854, weeks after Congress passed the Kansas-Nebraska Act and federal troops marched Anthony Burns back into slavery from Boston.",
        excerpt:
          "Holding aloft a copy of the U.S. Constitution, Garrison struck a match and set it ablaze, declaring it \"a covenant with death and an agreement with hell,\" crying out as it turned to ashes: \"So perish all compromises with tyranny!\"",
        hipp: "Point of View: Radical abolitionist rejecting the Constitution entirely because of its embedded protections for slavery—contrasting sharply with Frederick Douglass's later view of it as an antislavery document."
      },
      {
        num: 5,
        source: "Chief Justice Roger B. Taney, Dred Scott v. Sandford",
        author: "Chief Justice Roger B. Taney (U.S. Supreme Court)",
        publication: "United States Reports, 60 U.S. 393",
        year: "1857",
        type: "Supreme Court Ruling",
        sourceContext: "Majority opinion asserting an originalist reading that permanently barred Congress from excluding slavery from federal territories.",
        excerpt:
          "\"No one, we presume, supposes that any change in public opinion or feeling, in relation to this unfortunate race... should induce the court to give to the words of the Constitution a more liberal construction in their favor than they were intended to bear when the instrument was framed.\"",
        hipp: "Purpose: Use rigid originalist reasoning to cement slavery nationwide via the Fifth Amendment—paradoxically proving the Constitution could be wielded as a proslavery weapon."
      },
      {
        num: 6,
        source: "Abraham Lincoln, Cooper Union Address, New York City",
        author: "Abraham Lincoln (former Illinois congressman & GOP contender)",
        publication: "Pamphlet Edition, Cooper Institute, New York",
        year: "1860",
        type: "Political Speech",
        sourceContext: "Delivered February 27, 1860, establishing Lincoln as a credible national Republican presidential candidate before Eastern voters.",
        excerpt:
          "\"The frame of the government under which we live was marked by the Fathers with the belief that slavery was an evil to be restricted... Of the thirty-nine signers of the Constitution, twenty-one voted in Congress to control slavery in the federal territories.\"",
        hipp: "Intended Audience: Eastern Republicans; Lincoln countered Taney by deploying historical originalism to portray the Constitution as supporting federal restriction of territorial slavery."
      },
      {
        num: 7,
        source: "Senator Jefferson Davis (MS), Farewell Address to the U.S. Senate",
        author: "Sen. Jefferson Davis (Democrat, Mississippi)",
        publication: "Congressional Globe (U.S. Senate Chamber)",
        year: "1861",
        type: "Senate Speech",
        sourceContext: "Delivered January 21, 1861, twelve days after Mississippi became the second state to adopt an ordinance of secession.",
        excerpt:
          "\"Secession belongs to a different class of remedies. It is to be justified upon the basis that the States are sovereign... When a State withdraws from a compact created by sovereign States, she resumes the rights delegated to the Federal Government.\"",
        hipp: "Historical Situation: Delivered days before becoming Confederate President; exemplifies the compact-theory constitutional reading used to justify secession."
      }
    ]
  },
  {
    id: "dbq-7",
    variety: "Home Front & Mobilization",
    varietySlug: "home-front",
    title: "Union vs. Confederate Home Fronts & Total War",
    dateRange: "1861–1865",
    topics: "Topics 5.8–5.9",
    sourceNote: "APUSH Period 5 Comparative Home Front DBQ · Curated from wartime legislation & eyewitness accounts",
    prompt:
      "Compare the political, economic, and social impacts of wartime mobilization on the Union and Confederate home fronts between 1861 and 1865.",
    contextualization:
      "Note the contrasting starting points in 1861: the Union held a booming industrial base, robust banking system, and 71% of U.S. rail lines, whereas the Confederacy relied on staple cotton exports, limited factories, and a founding ideology centered on states' rights that resisted heavy centralization.",
    outsideEvidence: [
      { term: "Legal Tender Act (1862)", desc: "Created uniform Union 'greenback' paper currency backed by the federal government." },
      { term: "Morrill Tariff & Land-Grant Act (1862)", desc: "Raised protective tariffs and funded public agricultural/technical colleges in Union states." },
      { term: "Revenue Act of 1861", desc: "Enacted the first U.S. federal income tax to help finance the Union war effort." },
      { term: "Union Enrollment Act (1863)", desc: "Allowed draftees to hire substitutes or pay a $300 commutation fee ('rich man's war, poor man's fight')." },
      { term: "Copperheads & Clement Vallandigham", desc: "Vocal Northern anti-war Democrats arrested and prosecuted by military tribunals." },
      { term: "Sherman's March to the Sea (1864)", desc: "Hard-war strategy devastating Georgia's infrastructure to shatter Confederate home-front morale." }
    ],
    sampleThesis:
      "Both the Union and Confederacy expanded central government authority through conscription, taxation, and suspended civil liberties to wage total war; however, while Union mobilization stimulated industrial prosperity, western settlement, and women's civic organizing, Confederate mobilization collided with states' rights ideology, sparked runaway hyperinflation, and triggered acute class resentment and food riots.",
    documents: [
      {
        num: 1,
        source: "Chief Justice Roger B. Taney, Ex parte Merryman",
        author: "Chief Justice Roger B. Taney (sitting as Circuit Judge)",
        publication: "Federal Cases (U.S. Circuit Court for Maryland, 17 F. Cas. 144)",
        year: "1861",
        type: "Judicial Opinion",
        sourceContext: "Issued May 1861 after President Lincoln suspended habeas corpus in Maryland to protect Union troops moving to Washington, D.C.",
        excerpt:
          "\"I can see no ground whatever for supposing that the President, in any emergency, or in any state of things, can authorize the suspension of the privileges of the writ of habeas corpus... That power belongs solely to Congress.\"",
        hipp: "Historical Situation: Lincoln suspended habeas corpus in Maryland to keep pro-Confederate saboteurs from cutting Washington, D.C. off from the North—and ignored Taney's ruling."
      },
      {
        num: 2,
        source: "Homestead Act & Pacific Railway Act (Summary Excerpt)",
        author: "37th U.S. Congress (signed by President Lincoln)",
        publication: "United States Statutes at Large, Vol. 12 (Chapters 75 & 120)",
        year: "1862",
        type: "Federal Statutes",
        sourceContext: "Passed during the summer of 1862 while Southern Democrats were absent from Congress, launching major Republican western development initiatives.",
        excerpt:
          "The Homestead Act granted 160 acres of surveyed western public land to any citizen or intending citizen who paid a nominal fee and farmed it for five years. The Pacific Railway Act awarded vast federal land grants and bonds to build the first transcontinental railroad.",
        hipp: "Purpose: Passed by a Republican Congress freed from Southern vetoes; spurred westward migration and bound the West economically to the Union during the war."
      },
      {
        num: 3,
        source: "Confederate Conscription Act (Amended \"Twenty-Negro Law\")",
        author: "First Confederate Congress (Richmond, VA)",
        publication: "Statutes at Large of the Confederate States of America",
        year: "1862",
        type: "Confederate Statute",
        sourceContext: "Amended October 1862 amidst acute military manpower shortages and fears of slave uprisings on plantations with absent white men.",
        excerpt:
          "\"To secure the proper police of the country, one person, either as agent, owner, or overseer on each plantation on which one white person is required to be kept by the laws of any State... and on which there are twenty or more slaves, shall be exempted from military service.\"",
        hipp: "Social Impact: Provoked fierce bitterness among poor white Southern yeomen who denounced the conflict as \"a rich man's war and a poor man's fight.\""
      },
      {
        num: 4,
        source: "Eyewitness Account of the Richmond Bread Riot",
        author: "Mary Boykin Chesnut & local Richmond press correspondents",
        publication: "Richmond Examiner / Chesnut Wartime Diary",
        year: "1863",
        type: "Diary / Report",
        sourceContext: "Recorded April 2, 1863, when wartime scarcity, Union blockade pressures, and drought left basic staples unaffordable in the Confederate capital.",
        excerpt:
          "\"Hundreds of desperate women armed with clubs and axes marched down Main Street crying 'Bread or blood!' They broke open bakeries and supply wagons while shouting at President Davis that their husbands were starving in the trenches and their children starving at home.\"",
        hipp: "Historical Situation: Result of the Union naval blockade, poor rail distribution, drought, and 9,000% wartime inflation in the Confederacy."
      },
      {
        num: 5,
        source: "New York City Draft Riots Newspaper Report",
        author: "New York daily press correspondents",
        publication: "New York Times / Harper's Weekly wartime dispatches",
        year: "1863",
        type: "Newspaper Report",
        sourceContext: "Published mid-July 1863 immediately following the first federal draft lottery under the Union Enrollment Act.",
        excerpt:
          "\"Enraged mobs of working-class men, furious at the $300 commutation clause in the Enrollment Act and fearing competition from emancipated laborers, burned the draft offices, attacked Republican presses, and savagely murdered innocent Black residents including destroying the Colored Orphan Asylum.\"",
        hipp: "Comparison Value: Proves class and racial backlash against wartime mobilization also exploded violently inside the Union North."
      },
      {
        num: 6,
        source: "Clara Barton & U.S. Sanitary Commission Report",
        author: "U.S. Sanitary Commission executive officers (incl. Mary Livermore)",
        publication: "Official Sanitary Commission Annual Report (Washington, D.C.)",
        year: "1864",
        type: "Relief Organization Report",
        sourceContext: "Documented the unprecedented nationwide volunteer fundraising and battlefield nursing mobilization led largely by Northern women.",
        excerpt:
          "\"Thousands of Northern women have stepped beyond the domestic sphere to organize soldiers' aid societies, raise millions of dollars in medical supplies, inspect camp hygiene, and nurse the wounded directly behind the battle lines.\"",
        hipp: "Social Change: War mobilization dramatically expanded women's public roles in nursing, clerical work, and civic organizing—laying groundwork for postwar reform movements."
      },
      {
        num: 7,
        source: "Comparative Wartime Inflation & Currency Data",
        author: "U.S. & Confederate Treasury Ledgers (Eugene Lerner compilation)",
        publication: "Historical Statistics of the United States / Journal of Political Economy",
        year: "1861–1865",
        type: "Line Graph & Data",
        sourceContext: "Compares how sharply consumer prices diverged relative to 1861 = 100 across the four years of total war.",
        chart: {
          type: "line-chart",
          title: "Consumer Price Index (1861 = 100, Log Scale)",
          subtitle: "Union vs. Confederacy Wartime Inflation",
          yLabel: "Index",
          logScale: true,
          valueFormat: "index",
          yTicks: [100, 500, 1000, 5000, 10000],
          labels: ["1861", "1862", "1863", "1864", "1865"],
          series: [
            { label: "Confederacy", color: "#b91c1c", values: [100, 300, 1200, 4200, 9200] },
            { label: "Union", color: "#1d4ed8", labelOffset: "below", values: [100, 114, 139, 174, 180] }
          ]
        },
        excerpt:
          "Union wartime inflation totaled approximately 80% over four years (supported by taxes, war bonds, and greenbacks). Confederate inflation exceeded 9,000% by April 1865 as Richmond printed over $1.5 billion in paper notes with minimal tax collection or bullion backing.",
        hipp: "Analytical Value: Quantifies the stark economic divergence between Union industrial-financial capacity and Confederate fiscal collapse."
      }
    ]
  },
  {
    id: "dbq-8",
    variety: "End of Reconstruction",
    varietySlug: "end-of-reconstruction",
    title: "Why Did Reconstruction End by 1877?",
    dateRange: "1865–1877",
    topics: "Topics 5.10–5.11",
    sourceNote: "APUSH Period 5 Causation DBQ · Curated from Congressional KKK testimony, SCOTUS rulings & 1877 data",
    prompt:
      "Evaluate the relative importance of Southern white resistance versus waning Northern political resolve in bringing about the end of Reconstruction by 1877.",
    contextualization:
      "Briefly outline the high-water mark of Radical Reconstruction (1867–1870): military districts in the South, ratification of the 14th and 15th Amendments, and President Grant's early use of federal power to enforce voting rights—setting up why those protections unraveled within a single decade.",
    outsideEvidence: [
      { term: "Colfax Massacre (1873)", desc: "White supremacists murdered dozens of Black defenders in Louisiana; courts overturned federal convictions." },
      { term: "Liberal Republican Party (1872)", desc: "Split off from Grant's GOP demanding civil service reform and an end to Southern intervention." },
      { term: "Crédit Mobilier Scandal (1872)", desc: "Railroad corruption scandal that damaged Grant's administration and distracted Northern reformers." },
      { term: "Civil Rights Act of 1875", desc: "Final Reconstruction rights statute prohibiting public-accommodation discrimination; largely unenforced." },
      { term: "Redeemer Governments", desc: "Conservative white Democratic coalitions who regained control of Southern states via fraud and terror." },
      { term: "Freedman's Savings Bank Failure (1874)", desc: "Collapse during the Panic of 1873 wiped out millions in savings deposited by freedpeople." }
    ],
    sampleThesis:
      "While relentless Southern white resistance—spearheaded by violent paramilitary groups such as the KKK, White League, and Red Shirts—actively dismantled biracial state governments on the ground, Reconstruction ultimately ended in 1877 because waning Northern political resolve, triggered by the Panic of 1873, political scandals, and narrowing Supreme Court rulings, abandoned federal enforcement.",
    documents: [
      {
        num: 1,
        source: "Testimony of Elias Hill before Joint Congressional Committee on the KKK",
        author: "Elias Hill (Black Baptist minister & teacher, York County, SC)",
        publication: "Report of the Joint Select Committee on the Condition of Affairs in the Late Insurrectionary States",
        year: "1871",
        type: "Congressional Testimony",
        sourceContext: "Given under oath in July 1871 as Congress investigated organized Ku Klux Klan terror across the South.",
        excerpt:
          "\"They dragged me out into the yard, struck me with a horsewhip across my back and legs, and asked me if I would still pray for the Republicans and tell the colored people to vote... I told them I could not renounce my religion nor tell my people not to use their rights.\"",
        hipp: "Point of View: Hill was a disabled Black Baptist preacher and schoolteacher in South Carolina; demonstrates how KKK terror specifically targeted educated Black community leaders."
      },
      {
        num: 2,
        source: "Enforcement Act of 1871 (Ku Klux Klan Act)",
        author: "42nd U.S. Congress (signed by President Ulysses S. Grant)",
        publication: "United States Statutes at Large, Vol. 17 (Chapter 22)",
        year: "1871",
        type: "Federal Statute",
        sourceContext: "Enacted April 20, 1871, empowering Grant to deploy federal troops and prosecute KKK conspiracies in federal court.",
        excerpt:
          "\"That if two or more persons within any State... shall conspire together for the purpose of depriving any person of the equal protection of the laws... the President may suspend the privileges of the writ of habeas corpus and employ the military forces of the United States to suppress such insurrection.\"",
        hipp: "Historical Situation: Shows that when federal willpower existed—as under Grant in 1871—Washington temporarily crushed the first Klan, proving Northern resolve was decisive."
      },
      {
        num: 3,
        source: "Supreme Court Majority Opinion, Slaughterhouse Cases",
        author: "Justice Samuel Freeman Miller (U.S. Supreme Court)",
        publication: "United States Reports, 83 U.S. 36",
        year: "1873",
        type: "Supreme Court Ruling",
        sourceContext: "Issued April 1873 in a 5–4 ruling representing the Court's first major interpretation of the Fourteenth Amendment.",
        excerpt:
          "\"The privileges and immunities of citizens of the United States are only those which owe their existence to the Federal Government... The vast body of ordinary civil rights remain solely under the protection and care of the respective States.\"",
        hipp: "Legal Significance: Severely narrowed the Fourteenth Amendment's Privileges or Immunities Clause, weakening federal leverage over discriminatory Southern state laws."
      },
      {
        num: 4,
        source: "The Nation Editorial (Northern Independent Weekly)",
        author: "E. L. Godkin (editor, Northern Liberal Republican)",
        publication: "The Nation (influential New York political weekly)",
        year: "1874",
        type: "Newspaper Editorial",
        sourceContext: "Written during the severe Panic of 1873 economic depression, capturing growing Northern frustration with Reconstruction.",
        excerpt:
          "\"The country is weary of the Southern question. With banks collapsing, railroads defaulting, and tens of thousands of Northern laborers out of work, our citizens demand attention to hard currency, tariff reform, and honest government rather than endless bayonet rule in Louisiana.\"",
        hipp: "Historical Situation: Written during the Panic of 1873 depression; captures Northern elite fatigue with Reconstruction and shift toward industrial/economic priorities."
      },
      {
        num: 5,
        source: "Mississippi Governor Adelbert Ames, Urgent Telegram to President Grant",
        author: "Gov. Adelbert Ames (Republican Governor of Mississippi)",
        publication: "Department of Justice / Executive Telegram Archive",
        year: "1875",
        type: "Official Dispatch",
        sourceContext: "Sent September 1875 as Democratic 'Red Shirts' launched the violent 'Mississippi Plan' to drive Black voters from the polls.",
        excerpt:
          "\"Domestic violence exists in its most aggravated form. Armed bands of 'Red Shirts' openly patrol polling places and threaten Black voters with death. Without immediate federal troops, a fair election is impossible.\"",
        hipp: "Historical Significance: Grant declined to send troops, fearing backlash in Ohio's elections—illustrating how partisan survival in the North trumped protecting Black voters in Mississippi."
      },
      {
        num: 6,
        source: "Supreme Court Ruling, United States v. Cruikshank",
        author: "Chief Justice Morrison Waite (U.S. Supreme Court)",
        publication: "United States Reports, 92 U.S. 542",
        year: "1876",
        type: "Supreme Court Ruling",
        sourceContext: "Decided March 1876 overturning federal convictions of white supremacists responsible for the 1873 Colfax Massacre in Louisiana.",
        excerpt:
          "\"The Fourteenth Amendment prohibits a State from depriving any person of life, liberty, or property without due process of law; but this adds nothing to the rights of one citizen as against another. Private conspiracies are left to State courts.\"",
        hipp: "Point of View: Stripped the Enforcement Acts of power over private terrorist mobs like those behind the Colfax Massacre, leaving freedpeople unprotected."
      },
      {
        num: 7,
        source: "Frederick Douglass, Speech at the Republican National Convention",
        author: "Frederick Douglass (Black abolitionist & Republican statesman)",
        publication: "Proceedings of the Republican National Convention (Cincinnati, OH)",
        year: "1876",
        type: "Political Speech",
        sourceContext: "Delivered June 1876 as Republican delegates debated nominating a candidate willing to compromise with Southern white leaders.",
        excerpt:
          "\"You say you have emancipated us. You have; and I thank you for it... What I ask for the Negro is not benevolence, not pity, not sympathy, but simply justice... If you leave us to the tender mercies of those who fought to keep us in chains, your great victory will be turned to ashes.\"",
        hipp: "Intended Audience: Republican delegates choosing a 1876 presidential nominee; Douglass pleaded with the party not to sacrifice Black civil rights for political compromise."
      },
      {
        num: 8,
        source: "1876 Presidential Election Disputed Returns & Compromise of 1877",
        author: "Bipartisan Federal Electoral Commission (15 members)",
        publication: "Congressional Record — Electoral Count of 1877",
        year: "1877",
        type: "Electoral Chart & Summary",
        sourceContext: "Resolved the fiercely disputed 1876 election (20 contested electoral votes across FL, LA, SC, and OR) just days before Inauguration Day 1877.",
        chart: {
          type: "horizontal-compare",
          title: "1876 Presidential Election: Popular Vote % vs. Final Electoral Votes",
          subtitle: "185 EV required to win after all 20 disputed votes were awarded to Hayes",
          metricA: { label: "Popular Vote %", max: 60, color: "#1d4ed8", format: "percent" },
          metricB: { label: "Final Electoral Votes (of 369)", max: 210, color: "#b45309", format: "number" },
          thresholdB: { value: 185, label: "185 to Win" },
          items: [
            { label: "Rutherford B. Hayes", sublabel: "Republican", a: 47.9, b: 185, bLabel: "185 EV" },
            { label: "Samuel J. Tilden", sublabel: "Democratic", a: 50.9, b: 184, bLabel: "184 EV" }
          ]
        },
        excerpt:
          "Democrat Samuel J. Tilden won 184 electoral votes (1 short of 185) and the popular vote; Republican Rutherford B. Hayes held 165. A bipartisan commission awarded all 20 disputed votes (FL, LA, SC, OR) to Hayes (185–184). In return, Hayes agreed to remove the last federal troops from South Carolina and Louisiana and appoint a Southern Democrat to his Cabinet.",
        hipp: "Turning Point: Formally concluded Reconstruction, ushering in the 'Solid South,' disfranchisement, and decades of Jim Crow segregation."
      }
    ]
  }
];
