import type { Word } from "../engine";

// English word | Turkish meaning | Turkish example | English translation.
// The English headword is also the storage key. Keep it stable when revising examples.
const entries = `apple|elma|Beslenme çantama bir elma koydum.|I put an apple in my lunch bag.
book|kitap|Bu kitabı tren yolculuğunda bitirdim.|I finished this book on the train.
window|pencere|Oda havasız kaldı, pencereyi açar mısın?|The room is stuffy. Could you open the window?
key|anahtar|Anahtar mutfak masasının üstünde.|The key is on the kitchen table.
bread|ekmek|Kahvaltı için taze ekmek aldık.|We bought fresh bread for breakfast.
butter|tereyağı|Tavada biraz tereyağı erit.|Melt some butter in the pan.
cheese|peynir|Sandviçte peynir var mı?|Is there cheese in the sandwich?
milk|süt|Sütü buzdolabına geri koy.|Put the milk back in the fridge.
shirt|gömlek|İş görüşmesine beyaz bir gömlek giydi.|He wore a white shirt to the interview.
sweater|kazak|Akşam serin olursa kazağını giy.|Put on your sweater if it gets cool in the evening.
jacket|ceket|Ceketimi sandalyenin arkasına astım.|I hung my jacket on the back of the chair.
coat|kaban|Kış için sıcak tutan bir kaban aldım.|I bought a warm coat for the winter.
hair|saç|Islak saçla dışarı çıktım.|I went out with wet hair.
head|baş|Alçak kapıdan geçerken başını eğdi.|He lowered his head as he went through the low doorway.
face|yüz|Sabah yüzümü soğuk suyla yıkarım.|I wash my face with cold water in the morning.
eye|göz|Gözüme biraz toz kaçtı.|Some dust got into my eye.
family|aile|Ailemle pazar günleri yemek yerim.|I eat with my family on Sundays.
mother|anne|Annem bu hafta bizi ziyarete geliyor.|My mother is coming to visit us this week.
father|baba|Babam her sabah gazete okur.|My father reads the newspaper every morning.
parent|ebeveyn|Her öğrenci yanında bir ebeveyn getirebilir.|Each student can bring a parent.
job|iş|Yeni işime pazartesi başlıyorum.|I start my new job on Monday.
office|ofis|Ofis istasyona yakın.|The office is close to the station.
desk|çalışma masası|Dosyalar çalışma masamın üzerinde.|The files are on my desk.
meeting|toplantı|Toplantı on dakika gecikmeli başladı.|The meeting started ten minutes late.
school|okul|Okul bu hafta erken kapanıyor.|School closes early this week.
classroom|sınıf (derslik)|Sınıfta on iki sıra var.|There are twelve desks in the classroom.
lesson|ders|İlk ders saat dokuzda başlıyor.|The first lesson begins at nine.
homework|ev ödevi|Ev ödevimi akşam yemeğinden önce bitirdim.|I finished my homework before dinner.
holiday|tatil|Tatilde trene binip dağlara gittik.|We took the train to the mountains on holiday.
weekend|hafta sonu|Hafta sonu yağmur yağacakmış.|It's supposed to rain this weekend.
morning|sabah|Onu bu sabah markette gördüm.|I saw her at the supermarket this morning.
noon|öğle vakti|Otobüs öğle vakti kalkıyor.|The bus leaves at noon.
earth|Dünya (gezegen)|Dünya Güneş'in etrafında döner.|The Earth goes around the Sun.
ground|yer (zemin)|Elma yere düştü.|The apple fell to the ground.
soil|toprak|Yağmurdan sonra toprak yumuşaktı.|The soil was soft after the rain.
sand|kum|Ayakkabımın içine kum girdi.|Sand got into my shoe.
city|şehir|Şehir geceleri ışıl ışıl oluyor.|The city lights up at night.
town|kasaba|Küçük bir sahil kasabasında büyüdüm.|I grew up in a small coastal town.
village|köy|Köye giden son otobüs altıda.|The last bus to the village leaves at six.
neighbourhood|mahalle|Bu mahallede güzel bir park var.|There's a nice park in this neighbourhood.
always|her zaman|Telefonumu her zaman yanımda taşırım.|I always carry my phone with me.
usually|genellikle|İşe genellikle yürüyerek giderim.|I usually walk to work.
often|sık sık|Bu parkta sık sık yürürüz.|We often walk in this park.
sometimes|bazen|Bazen işten eve bisikletle dönüyorum.|I sometimes cycle home from work.
be|olmak|Büyüyünce veteriner olmak istiyor.|She wants to be a vet when she grows up.
have|sahip olmak, var|Evimizde iki yatak odası var.|Our house has two bedrooms.
become|hâline gelmek, olmak|Yıllar sonra iyi arkadaş oldular.|They became good friends years later.
do|yapmak|Ödevini yemekten önce yap.|Do your homework before dinner.
look|bakmak|Şu haritaya bir bak.|Look at this map.
see|görmek|Pencereden denizi görebiliyoruz.|We can see the sea from the window.
notice|fark etmek|Kapının açık olduğunu fark ettim.|I noticed that the door was open.
watch over|göz kulak olmak|Ben alışverişteyken çocuklara göz kulak olur musun?|Could you watch over the children while I shop?
buy|satın almak|Yarın yeni bir sırt çantası alacağım.|I'll buy a new backpack tomorrow.
sell|satmak|Komşumuz eski arabasını sattı.|Our neighbour sold her old car.
pay|ödemek|Hesabı nakit ödeyebilir miyim?|Can I pay the bill in cash?
spend|harcamak, geçirmek|Geçen hafta sonunu evde geçirdik.|We spent last weekend at home.
read|okumak|Yatmadan önce birkaç sayfa okudum.|I read a few pages before bed.
write|yazmak|Lütfen adını ilk satıra yaz.|Please write your name on the first line.
spell|harf harf söylemek|Soyadını harf harf söyler misin?|Could you spell your surname?
remember|hatırlamak|Kafenin adını hatırlamıyorum.|I don't remember the name of the cafe.
send|göndermek|Fotoğrafları sana akşam göndereceğim.|I'll send you the photos this evening.
call|aramak|Eve varınca beni ara.|Call me when you get home.
meet|buluşmak, tanışmak|Arkadaşlarımla istasyonda buluştum.|I met my friends at the station.
visit|ziyaret etmek|Bu hafta sonu teyzemi ziyaret edeceğim.|I'll visit my aunt this weekend.
work|çalışmak|Kardeşim küçük bir otelde çalışıyor.|My sister works at a small hotel.
build|inşa etmek|Köyün yanına yeni bir köprü inşa ediyorlar.|They're building a new bridge beside the village.
repair|onarmak|Dün bisikletimin frenini onardım.|I repaired my bike brake yesterday.
break|kırmak, kırılmak|Bardak yere düşünce kırıldı.|The glass broke when it fell on the floor.
empty|boş (sıfat)|Otobüsün arkasında iki boş koltuk vardı.|There were two empty seats at the back of the bus.
bright|parlak, aydınlık|Salon sabahları çok aydınlık oluyor.|The living room is very bright in the mornings.
noisy|gürültülü|Kafe öğle saatlerinde gürültülü oluyor.|The cafe gets noisy at lunchtime.
quiet|sessiz|Sınav için sessiz bir yer arıyorum.|I'm looking for a quiet place to study for the exam.
water|su|Yürüyüşe çıkmadan önce biraz su iç.|Drink some water before you go for a walk.
friend|arkadaş|Bir arkadaşımla öğle yemeği yiyeceğim.|I'm having lunch with a friend.
door|kapı|Çıkarken kapıyı kapat.|Close the door on your way out.
chair|sandalye|Pencerenin yanına bir sandalye çektim.|I pulled a chair over to the window.
yogurt|yoğurt|Yoğurdu meyveyle yemeyi seviyorum.|I like eating yogurt with fruit.
egg|yumurta|Kek için iki yumurta kır.|Crack two eggs for the cake.
flour|un|Hamur yapışkan olursa biraz un ekle.|Add some flour if the dough is sticky.
sugar|şeker|Kahveme şeker koymuyorum.|I don't put sugar in my coffee.
dress|elbise|Düğüne mavi bir elbise giydi.|She wore a blue dress to the wedding.
skirt|etek|Bu etek dizimin biraz altında bitiyor.|This skirt ends just below my knee.
trousers|pantolon|Bu pantolonun paçası çok uzun.|These trousers are too long.
jeans|kot pantolon|Kot pantolonum hâlâ kurumadı.|My jeans are still wet.
ear|kulak|Soğukta kulaklarım hemen üşüyor.|My ears get cold quickly in cold weather.
nose|burun|Soğuk algınlığından burnum tıkalı.|My nose is blocked because of a cold.
mouth|ağız|Dişçi ağzımı açmamı istedi.|The dentist asked me to open my mouth.
tooth|diş|Dün geceden beri bir dişim ağrıyor.|A tooth has been hurting since last night.
child|çocuk|Bir çocuk bana yolu sordu.|A child asked me for directions.
baby|bebek|Bebek bütün gece uyudu.|The baby slept all night.
son|oğul|Oğlu bu yıl okula başladı.|Her son started school this year.
daughter|kız evlat|Kızım bana bir resim çizdi.|My daughter drew me a picture.
project|proje|Projeyi cuma gününe kadar bitirmeliyiz.|We have to finish the project by Friday.
task|görev|İlk görevim e-postaları kontrol etmekti.|My first task was to check the emails.
report|rapor|Raporu öğleden sonra göndereceğim.|I'll send the report this afternoon.
file|dosya|Dosyayı yanlış klasöre kaydettim.|I saved the file in the wrong folder.
exam|sınav|Sınav için hafta boyunca çalıştı.|She studied for the exam all week.
grade|not (puan)|Matematik sınavından iyi bir not aldım.|I got a good grade on the maths exam.
course|kurs|Bu yaz bir fotoğrafçılık kursuna katıldım.|I took a photography course this summer.
subject|ders konusu|Tarih okulda en sevdiğim dersti.|History was my favourite subject at school.
afternoon|öğleden sonra|Öğleden sonra biraz dinlendim.|I rested a little in the afternoon.
evening|akşam|Akşam komşumuza uğradık.|We stopped by our neighbour's in the evening.
night|gece|Gece boyunca kar yağdı.|It snowed throughout the night.
midnight|gece yarısı|Eve gece yarısından hemen önce vardık.|We got home just before midnight.
rock|kaya|Yolun kenarında büyük bir kaya vardı.|There was a large rock beside the path.
stone|taş|Gölden küçük, yuvarlak bir taş çıkardı.|She picked up a small, round stone from the lake.
mountain|dağ|Uzaktan dağın zirvesini gördük.|We saw the top of the mountain from a distance.
hill|tepe|Evin arkasındaki tepeye çıktık.|We climbed the hill behind the house.
street|sokak|Bu sokak geceleri sessiz oluyor.|This street is quiet at night.
road|yol|Kar yüzünden yol kapandı.|The road was closed because of snow.
path|patika|Dar patika göle kadar gidiyor.|The narrow path goes all the way to the lake.
pavement|kaldırım|Bisikleti kaldırımda sürme.|Don't ride your bike on the pavement.
rarely|nadiren|Hafta içi nadiren dışarıda yemek yeriz.|We rarely eat out on weekdays.
never|hiçbir zaman|Sabahları hiç kahve içmem.|I never drink coffee in the morning.
already|çoktan|Bileti çoktan aldım.|I've already bought the ticket.
still|hâlâ|Kütüphane hâlâ açık.|The library is still open.
make|yapmak, hazırlamak|Bugün öğle yemeğine sandviç yapacağım.|I'll make a sandwich for lunch today.
go|gitmek|Her cuma trenle şehre gidiyoruz.|We go to the city by train every Friday.
come|gelmek|Yarın bize kahvaltıya gelir misin?|Will you come over for breakfast tomorrow?
live|yaşamak|Büyükannem denize yakın bir kasabada yaşıyor.|My grandmother lives in a town near the sea.
hear|duymak|Dışarıdan bir ses duydum.|I heard a sound outside.
listen|dinlemek|Müzik dinlerken yemek hazırladım.|I prepared dinner while listening to music.
touch|dokunmak|Boyası kurumadan duvara dokunma.|Don't touch the wall until the paint is dry.
feel|hissetmek|Daha iyi hissediyorum, teşekkürler.|I feel better, thanks.
save|biriktirmek, kaydetmek|Yeni bisiklet için para biriktiriyorum.|I'm saving money for a new bike.
borrow|ödünç almak|Kütüphaneden bir kitap ödünç aldım.|I borrowed a book from the library.
lend|ödünç vermek|Bana şemsiyeni ödünç verir misin?|Could you lend me your umbrella?
choose|seçmek|Çocuklar en büyük karpuzu seçti.|The children chose the biggest watermelon.
forget|unutmak|Pencereyi kapatmayı unuttum.|I forgot to close the window.
guess|tahmin etmek|Kutunun içinde ne olduğunu tahmin et.|Guess what's inside the box.
check|kontrol etmek|Evden çıkmadan saati kontrol ettim.|I checked the time before leaving home.
compare|karşılaştırmak|Satın almadan önce fiyatları karşılaştır.|Compare prices before you buy.
invite|davet etmek|Komşumuzu çaya davet ettik.|We invited our neighbour for tea.
join|katılmak|Öğle yemeğinde bize katılır mısın?|Would you like to join us for lunch?
help|yardım etmek|Bavulu taşımama yardım eder misin?|Could you help me carry the suitcase?
support|desteklemek|Ailem bu kararımı destekliyor.|My family supports this decision.
cut|kesmek|Ekmeği altı dilime kes.|Cut the bread into six slices.
draw|çizmek|Çocuk tahtaya bir balık çizdi.|The child drew a fish on the board.
paint|boyamak|Mutfak duvarlarını yeşile boyadık.|We painted the kitchen walls green.
design|tasarlamak|Bahçedeki bankı kendisi tasarladı.|She designed the bench in the garden herself.
busy|meşgul|Bu sabah biraz meşgulüm.|I'm a little busy this morning.
ready|hazır|Yemek hazır, masaya gelin.|Dinner is ready. Come to the table.
simple|basit|Bu sorunun basit bir cevabı var.|There's a simple answer to this question.
easy|kolay|Bu tarifin yapımı kolay.|This recipe is easy to make.
table|masa|Tabakları masaya koyar mısın?|Could you put the plates on the table?
bag|çanta|Çantamı otobüste unuttum.|I left my bag on the bus.
pen|tükenmez kalem|Bu formu doldurmak için bir tükenmez kaleme ihtiyacım var.|I need a pen to fill in this form.
pencil|kurşun kalem|Taslağı kurşun kalemle çizdim.|I drew the sketch in pencil.
salt|tuz|Çorbaya çok az tuz ekledim.|I added very little salt to the soup.
oil|yağ|Tavaya biraz yağ dök.|Pour a little oil into the pan.
vinegar|sirke|Salataya bir kaşık sirke ekledim.|I added a spoonful of vinegar to the salad.
lemon|limon|Balığın üzerine limon sık.|Squeeze some lemon over the fish.
shorts|şort|Hava sıcak olduğu için şort giydim.|I wore shorts because it was hot.
socks|çorap|Temiz çoraplar çekmecede.|The clean socks are in the drawer.
shoes|ayakkabı|Islak ayakkabılarımı kapının dışında bıraktım.|I left my wet shoes outside the door.
boots|bot|Karda yürümek için botlarını giy.|Wear your boots to walk in the snow.
lip|dudak|Soğuk havada dudaklarım çatlıyor.|My lips crack in cold weather.
tongue|dil (organ)|Sıcak çorbayla dilimi yaktım.|I burned my tongue on the hot soup.
neck|boyun|Yanlış yastık yüzünden boynum ağrıyor.|My neck hurts because I used the wrong pillow.
shoulder|omuz|Çantayı sağ omzunda taşıdı.|She carried the bag on her right shoulder.
brother|erkek kardeş|Erkek kardeşim yakında taşınacak.|My brother is moving soon.
sister|kız kardeş|Kız kardeşim hafta sonu bize gelecek.|My sister is coming to see us this weekend.
grandmother|büyükanne|Büyükannem bana örgü örmeyi öğretti.|My grandmother taught me how to knit.
grandfather|büyükbaba|Büyükbabam bahçede çalışmayı sever.|My grandfather likes working in the garden.
folder|klasör|Fotoğrafları ayrı bir klasöre koy.|Put the photos in a separate folder.
note|not|Buzdolabına kısa bir not bıraktım.|I left a short note on the fridge.
message|mesaj|Eve varınca bana mesaj gönder.|Send me a message when you get home.
email|e-posta|E-postama bir fotoğraf ekledim.|I attached a photo to my email.
history|tarih (geçmiş)|Bu kitap şehrin tarihini anlatıyor.|This book tells the history of the city.
science|bilim|Çocukların bilimle ilgilenmesini istiyoruz.|We want children to be interested in science.
maths|matematik|Matematikte kesirleri öğreniyoruz.|We're learning fractions in maths.
language|dil (iletişim)|Yeni bir dil öğrenmek zaman alır.|Learning a new language takes time.
day|gün|Parkta güzel bir gün geçirdik.|We spent a lovely day in the park.
week|hafta|Bir hafta içinde geri döneceğim.|I'll be back in a week.
month|ay (zaman)|Kurs bir ay sürecek.|The course will last a month.
year|yıl|Buraya ilk kez geçen yıl geldik.|We first came here last year.
valley|vadi|Vadi sabahları sisle kaplanıyor.|The valley is covered in fog in the mornings.
forest|orman|Ormanda işaretli yolu takip ettik.|We followed the marked path through the forest.
tree|ağaç|Bahçeye bir elma ağacı diktik.|We planted an apple tree in the garden.
branch|dal|Rüzgârda bir dal kırıldı.|A branch broke in the wind.
corner|köşe|Köşedeki dükkân sabah erken açılır.|The shop on the corner opens early in the morning.
square|meydan|Meydanda açık hava konseri vardı.|There was an open-air concert in the square.
bridge|köprü|Köprüden geçince sola dön.|Turn left after crossing the bridge.
tunnel|tünel|Tren uzun bir tünele girdi.|The train entered a long tunnel.
again|tekrar|Bu şarkıyı tekrar dinleyelim.|Let's listen to this song again.
soon|birazdan|Merak etme, otobüs birazdan gelir.|Don't worry. The bus will be here soon.
later|daha sonra|Seni daha sonra arayacağım.|I'll call you later.
early|erken|İstasyona erken gittik.|We got to the station early.
stay|kalmak|Bu gece bir arkadaşımda kalacağım.|I'll stay with a friend tonight.
walk|yürümek|Güzel havalarda okula yürürüm.|I walk to school when the weather is nice.
run|koşmak|Çocuklar otobüse yetişmek için koştu.|The children ran to catch the bus.
jump|zıplamak|Köpek su birikintisinin üzerinden zıpladı.|The dog jumped over the puddle.
eat|yemek|Akşam yemeğini genelde evde yeriz.|We usually eat dinner at home.
sip|yudumlamak|Sabah kahvemi yavaş yavaş yudumladım.|I sipped my morning coffee slowly.
bite|ısırmak|Köpek oyuncağını ısırdı.|The dog bit its toy.
chew|çiğnemek|Yemeğini yavaşça çiğne.|Chew your food slowly.
prefer|tercih etmek|Kahve yerine çayı tercih ederim.|I prefer tea to coffee.
try|denemek|Yeni otobüs güzergâhını denedim.|I tried the new bus route.
use|kullanmak|Kek için küçük bir kalıp kullan.|Use a small tin for the cake.
need|ihtiyacı olmak|Biraz daha zamana ihtiyacımız var.|We need a little more time.
count|saymak|Masadaki tabakları sayar mısın?|Could you count the plates on the table?
measure|ölçmek|Perde almadan önce pencereyi ölçtük.|We measured the window before buying curtains.
weigh|tartmak|Yola çıkmadan önce bavulu tarttım.|I weighed the suitcase before leaving.
add|eklemek|Sosa biraz limon ekle.|Add some lemon to the sauce.
ask|sormak, istemek|Bana otobüsün saatini sordu.|She asked me what time the bus left.
reply|yanıt vermek|Mesajına hemen yanıt verdim.|I replied to your message right away.
say|söylemek|Bana teşekkür etti.|She said thank you to me.
tell|anlatmak, söylemek|Bana yolculuğunu anlat.|Tell me about your trip.
create|oluşturmak|Fotoğraflar için yeni bir klasör oluştur.|Create a new folder for the photos.
connect|bağlamak|Bilgisayarı ekrana bağladım.|I connected the computer to the screen.
print|yazdırmak|Formu yazdırıp imzaladım.|I printed the form and signed it.
sign|imzalamak|Lütfen adınızın altını imzalayın.|Please sign below your name.
difficult|zor|İlk soru beklediğimden daha zordu.|The first question was more difficult than I expected.
possible|mümkün|Bugün filmi izlemek mümkün mü?|Is it possible to watch the film today?
impossible|imkânsız|Bu gürültüde uyumak imkânsız.|It's impossible to sleep with this noise.
correct|doğru|İkinci cevap doğru.|The second answer is correct.
paper|kâğıt|Bir parça kâğıda numaranı yaz.|Write your number on a piece of paper.
notebook|defter|Yeni kelimeleri defterime yazıyorum.|I write new words in my notebook.
phone|telefon|Telefonumun şarjı bitti.|My phone ran out of battery.
computer|bilgisayar|Bilgisayar bugün çok yavaş çalışıyor.|The computer is running very slowly today.
orange|portakal|Alışverişten iki portakal aldım.|I bought two oranges when I went shopping.
banana|muz|Koşudan önce bir muz yedim.|I ate a banana before my run.
pear|armut|Bu armut henüz olgunlaşmamış.|This pear isn't ripe yet.
peach|şeftali|Şeftaliyi dilimleyip yoğurduma ekledim.|I sliced the peach and added it to my yogurt.
hat|şapka|Güneşe çıkarken şapka tak.|Wear a hat when you go out in the sun.
scarf|atkı|Atkını sıkıca sar, dışarıda rüzgâr var.|Wrap your scarf tightly. It's windy outside.
gloves|eldiven|Bisiklete binerken eldiven taktım.|I wore gloves while riding my bike.
belt|kemer|Kemer bu pantolonla uyumlu.|The belt goes well with these trousers.
arm|kol|Soruyu duyunca kolunu kaldırdı.|She raised her arm when she heard the question.
elbow|dirsek|Dirseğimi masanın köşesine çarptım.|I hit my elbow on the corner of the table.
hand|el|Karşıya geçerken çocuğun elini tut.|Hold the child's hand while crossing the street.
finger|parmak|Yemek yaparken parmağımı kestim.|I cut my finger while cooking.
aunt|teyze, hala|Teyzem bizi akşam yemeğine çağırdı.|My aunt invited us to dinner.
uncle|amca, dayı|Dayım bana satranç oynamayı öğretti.|My uncle taught me how to play chess.
cousin|kuzen|Kuzenimle aynı okulda okuyoruz.|My cousin and I go to the same school.
husband|koca, eş|Eşi her cuma akşam yemeğini hazırlıyor.|Her husband makes dinner every Friday.
address|adres|Yeni adresini mesajla gönder.|Send me your new address in a message.
name|isim|Adını listenin başında gördüm.|I saw your name at the top of the list.
number|sayı|Bir ile on arasında bir sayı seç.|Choose a number between one and ten.
list|liste|Alışveriş listesini evde bıraktım.|I left the shopping list at home.
word|kelime|Bu kelimeyi ilk kez görüyorum.|This is the first time I've seen this word.
sentence|cümle|Bir sonraki cümleyi sesli oku.|Read the next sentence aloud.
meaning|anlam|Kelimenin anlamını tahmin et.|Guess the meaning of the word.
example|örnek|Öğretmen daha basit bir örnek verdi.|The teacher gave a simpler example.
hour|saat (süre)|Buradan trenle bir saat sürüyor.|It takes an hour by train from here.
minute|dakika|Bir dakika bekler misin?|Could you wait a minute?
second|saniye|Ekran birkaç saniye karardı.|The screen went dark for a few seconds.
today|bugün|Bugün öğle yemeğini evde yiyeceğim.|I'll have lunch at home today.
leaf|yaprak|Defterimin arasında kuru bir yaprak buldum.|I found a dry leaf inside my notebook.
root|kök|Ağacın kökleri kaldırıma kadar uzanıyor.|The tree's roots reach as far as the pavement.
seed|tohum|Küçük bir saksıya üç tohum ektim.|I planted three seeds in a small pot.
flower|çiçek|Yolun kenarında sarı çiçekler gördük.|We saw yellow flowers by the path.
park|park|Parkta bir bankta oturduk.|We sat on a bench in the park.
bench|bank (oturak)|Boş bir bank bulup oturduk.|We found an empty bench and sat down.
playground|oyun alanı|Okulun arkasında bir oyun alanı var.|There's a playground behind the school.
building|bina|Bu bina eskiden bir okulmuş.|This building used to be a school.
late|geç|Toplantıya geç kaldım.|I was late for the meeting.
almost|neredeyse|Otobüsü neredeyse kaçırıyorduk.|We almost missed the bus.
enough|yeterince|Bugün yeterince su içmedim.|I didn't drink enough water today.
together|birlikte|Bu yemeği birlikte hazırladık.|We prepared this meal together.
swim|yüzmek|Küçükken nehirde yüzerdik.|We used to swim in the river as children.
ride|binmek, sürmek|Hafta sonları bisiklete binerim.|I ride my bike at weekends.
drive|araba sürmek|Gece uzun mesafe araba sürmeyi sevmiyorum.|I don't like to drive long distances at night.
travel|seyahat etmek|Yazın trenle seyahat etmeyi seviyorum.|I like to travel by train in the summer.
wash|yıkamak|Yemek yapmadan önce ellerini yıka.|Wash your hands before you cook.
clean|temizlemek|Camları dün temizledik.|We cleaned the windows yesterday.
sweep|süpürmek|Mutfak zeminini süpürür müsün?|Could you sweep the kitchen floor?
wipe|silmek|Masadaki suyu bir bezle sil.|Wipe the water off the table with a cloth.
want|istemek|Yazın yeni bir dil öğrenmek istiyorum.|I want to learn a new language this summer.
like|sevmek, hoşlanmak|Yağmurun sesini seviyorum.|I like the sound of rain.
love|çok sevmek|Kardeşim yemek yapmayı çok seviyor.|My brother loves cooking.
hate|nefret etmek|Kalabalık otobüslere binmekten nefret ediyorum.|I hate getting on crowded buses.
remove|çıkarmak, kaldırmak|Kapının önündeki eski kutuları kaldırdık.|We removed the old boxes from in front of the door.
include|içermek, dâhil etmek|Biletin fiyatına kahvaltı dâhil.|The ticket price includes breakfast.
share|paylaşmak|Bir şemsiyeyi üç kişi paylaştık.|The three of us shared one umbrella.
give|vermek|Ona son dilim ekmeği verdim.|I gave her the last slice of bread.
speak|konuşmak|Toplantıda yavaş konuştu.|He spoke slowly at the meeting.
talk|konuşmak, sohbet etmek|Dün iş hakkında konuştuk.|We talked about work yesterday.
explain|açıklamak|Kuralları tekrar açıklar mısın?|Could you explain the rules again?
describe|betimlemek, tarif etmek|Kayıp çantanı tarif edebilir misin?|Can you describe your missing bag?
fill|doldurmak|Şişeyi soğuk suyla doldurdum.|I filled the bottle with cold water.
wrong|yanlış|Yanlış otobüse binmişim.|I got on the wrong bus.
important|önemli|Bu toplantı benim için önemli.|This meeting is important to me.
useful|faydalı|Bu sözlük öğrenciler için faydalı.|This dictionary is useful for students.
careful|dikkatli|Merdiven ıslak, dikkatli ol.|The stairs are wet. Be careful.
screen|ekran|Güneşte ekranı göremiyorum.|I can't see the screen in the sun.
charger|şarj aleti|Şarj aletini evde bırakmışım.|I left my charger at home.
bottle|şişe|Bu şişeyi çeşmede doldur.|Fill this bottle at the fountain.
cup|fincan|Bir fincan çay ister misin?|Would you like a cup of tea?
grape|üzüm|Üzümleri yemeden önce yıka.|Wash the grapes before eating them.
cherry|kiraz|Pazardan bir kilo kiraz aldık.|We bought a kilo of cherries at the market.
strawberry|çilek|Kekin üstünü çilekle süsledik.|We decorated the cake with strawberries.
watermelon|karpuz|Sıcak günde soğuk karpuz iyi gider.|Cold watermelon is nice on a hot day.
pocket|cep|Anahtarını ön cebine koy.|Put your key in your front pocket.
sleeve|giysi kolu|Gömleğin kolunda bir delik var.|There's a hole in the shirt sleeve.
zipper|fermuar|Çantamın fermuarı sıkıştı.|The zipper on my bag is stuck.
size|beden|Bu kazağın daha büyük bedeni var mı?|Does this sweater come in a larger size?
thumb|başparmak|Tenis oynarken başparmağımı incittim.|I hurt my thumb while playing tennis.
nail|tırnak|Bir tırnağım kapıya takılıp kırıldı.|One of my nails caught on the door and broke.
chest|göğüs|Kedim göğsümün üzerinde uyudu.|My cat slept on my chest.
back|sırt|Ağır kutuyu kaldırınca sırtım ağrıdı.|My back hurt after I lifted the heavy box.
wife|eş (kadın)|Eşim bugün işe bisikletle gitti.|My wife cycled to work today.
neighbour|komşu|Komşumuz bize biraz erik getirdi.|Our neighbour brought us some plums.
guest|misafir|Misafirler gelmeden önce masayı hazırladık.|We set the table before the guests arrived.
host|ev sahibi (davet)|Ev sahibi herkesi kapıda karşıladı.|The host greeted everyone at the door.
plan|plan|Hafta sonu için bir planımız var.|We have a plan for the weekend.
idea|fikir|Bu, küçük bir bahçe için güzel bir fikir.|That's a nice idea for a small garden.
question|soru|Dersin sonunda bir soru sordum.|I asked a question at the end of the lesson.
answer|cevap|Sorunun cevabı sayfanın altında.|The answer to the question is at the bottom of the page.
dictionary|sözlük|Kelimeye sözlükten baktım.|I looked up the word in a dictionary.
page|sayfa|Kitabın son sayfasını da okudum.|I read the last page of the book too.
chapter|bölüm (kitap)|Bu bölüm kısa bir hikâyeyle başlıyor.|This chapter begins with a short story.
story|hikâye|Çocuklara uyumadan önce bir hikâye okudum.|I read the children a story before bed.
tomorrow|yarın|Yarın daha erken kalkacağım.|I'll get up earlier tomorrow.
yesterday|dün|Dün telefonumu evde unutmuşum.|I left my phone at home yesterday.
calendar|takvim|Randevuyu takvimime işledim.|I put the appointment in my calendar.
date|tarih (gün, ay, yıl)|Toplantının tarihini değiştirdik.|We changed the date of the meeting.
grass|çimen|Çimen sabah yağmurundan sonra ıslaktı.|The grass was wet after the morning rain.
plant|bitki|Bu bitkinin fazla suya ihtiyacı yok.|This plant doesn't need much water.
field|tarla|Tarlada buğday yetişiyor.|Wheat grows in the field.
farm|çiftlik|Küçük bir çiftlikte büyüdüm.|I grew up on a small farm.
house|ev (bina)|Evin çatısı geçen yıl yenilendi.|The roof of the house was replaced last year.
home|ev (yaşadığın yer)|İşten sonra doğruca eve gittim.|I went straight home after work.
flat|daire|Üçüncü katta küçük bir daire kiraladık.|We rented a small flat on the third floor.
room|oda|En küçük oda bahçeye bakıyor.|The smallest room looks out onto the garden.
alone|yalnız başına|Sinema salonuna yalnız başına gitti.|She went to the cinema alone.
quickly|hızlıca|Telefonunu hızlıca cebine koydu.|He quickly put his phone in his pocket.
slowly|yavaşça|Yağmurda arabayı yavaşça sürdüm.|I drove slowly in the rain.
carefully|dikkatlice|Kutuyu raftan dikkatlice indir.|Take the box down from the shelf carefully.
arrive|varmak|Tren istasyona zamanında vardı.|The train arrived at the station on time.
leave|ayrılmak, çıkmak|Dün işten erken çıktım.|I left work early yesterday.
return|geri dönmek|Hafta sonu eve döneceğiz.|We'll return home at the weekend.
enter|girmek|Sessizce sınıfa girdiler.|They entered the classroom quietly.
fold|katlamak|Temiz havluları katladım.|I folded the clean towels.
hang|asmak|Anahtarı kapının yanındaki askıya astım.|I hung the key on the hook by the door.
wear|giymek, takmak|Soğukta kalın çorap giyerim.|I wear thick socks in cold weather.
dress up|özenle giyinmek|Düğün için özenle giyindik.|We dressed up for the wedding.
enjoy|keyif almak|Ailemle yürümekten keyif alıyorum.|I enjoy walking with my family.
hope|ummak|Umarım yarın hava güneşli olur.|I hope it's sunny tomorrow.
wish|dilemek|Ona iş görüşmesinde şans diledik.|We wished her luck with the interview.
think|düşünmek|Bu plan hakkında ne düşünüyorsun?|What do you think about this plan?
receive|almak, teslim almak|Sabah bir paket teslim aldım.|I received a parcel this morning.
agree|aynı fikirde olmak|Bu konuda seninle aynı fikirdeyim.|I agree with you about this.
refuse|reddetmek|O teklifi reddetti.|She refused the offer.
promise|söz vermek|Erken geleceğine söz verdi.|He promised to come early.
suggest|önermek|Yemekten sonra yürüyüş yapmayı önerdi.|She suggested taking a walk after dinner.
kind|nazik, iyi kalpli|Yeni komşumuz bize karşı çok nazik.|Our new neighbour is very kind to us.
polite|kibar|Garson herkese karşı kibardı.|The waiter was polite to everyone.
rude|kaba|Sıranın önüne geçmek kabalıktır.|It's rude to cut in line.
honest|dürüst|Bu konuda bana dürüst davrandı.|She was honest with me about it.
glass|bardak|Kendine bir bardak süt doldur.|Pour yourself a glass of milk.
plate|tabak|Bir tabak daha getirir misin?|Could you bring another plate?
bowl|kâse|Çorbayı geniş bir kâsede servis et.|Serve the soup in a large bowl.
spoon|kaşık|Balı küçük bir kaşıkla karıştır.|Stir the honey with a small spoon.
melon|kavun|Kavunu ortadan ikiye kes.|Cut the melon in half.
pineapple|ananas|Ananası küçük parçalara doğradım.|I cut the pineapple into small pieces.
plum|erik|Ağaçta birkaç erik kalmış.|There are a few plums left on the tree.
apricot|kayısı|Kahvaltıda kuru kayısı yedim.|I ate dried apricots for breakfast.
uniform|üniforma|Öğrenciler okulda üniforma giyiyor.|The students wear uniforms at school.
clothes|giysiler|Islak giysileri balkona astım.|I hung the wet clothes on the balcony.
ring|yüzük|Elini yıkamadan önce yüzüğünü çıkardı.|She took off her ring before washing her hands.
necklace|kolye|Kolyeyi küçük bir kutuda saklıyor.|She keeps the necklace in a small box.
stomach|mide|Çok hızlı yiyince midem ağrıyor.|My stomach hurts when I eat too fast.
leg|bacak|Uzun yürüyüşten sonra bacaklarım yoruldu.|My legs were tired after the long walk.
knee|diz|Düşerken dizimi yere vurdum.|I hit my knee on the ground when I fell.
ankle|ayak bileği|Merdivende ayak bileğimi burktum.|I twisted my ankle on the stairs.
couple|çift|Genç çift aynı mahallede büyümüş.|The young couple grew up in the same neighbourhood.
partner|partner, ortak|Ortağıyla birlikte küçük bir kafe işletiyor.|She runs a small cafe with her partner.
stranger|yabancı (tanımadığın kişi)|Bir yabancı bana doğru otobüsü gösterdi.|A stranger showed me the right bus.
person|kişi|Odada sadece bir kişi vardı.|There was only one person in the room.
problem|sorun|Bisikletimin freniyle ilgili bir sorun var.|There's a problem with my bike brake.
solution|çözüm|Su sızıntısına basit bir çözüm bulduk.|We found a simple solution to the leak.
mistake|hata|Adresi yazarken bir hata yapmışım.|I made a mistake when writing the address.
reason|sebep|Erken çıkmamın bir sebebi var.|There's a reason I'm leaving early.
novel|roman|Tatilde bir roman bitirdim.|I finished a novel on holiday.
poem|şiir|Bu şiiri okulda ezberlemiştim.|I learned this poem by heart at school.
journal|günlük|Düşüncelerimi her akşam günlüğüme yazıyorum.|I write my thoughts in my journal every evening.
newspaper|gazete|Gazeteyi sabah trende okudum.|I read the newspaper on the train this morning.
season|mevsim|Sonbahar en sevdiğim mevsim.|Autumn is my favourite season.
spring|ilkbahar|İlkbaharda bahçede çiçekler açar.|Flowers bloom in the garden in spring.
summer|yaz|Yazın sabahları denize giriyoruz.|We swim in the sea in the mornings in summer.
autumn|sonbahar|Sonbaharda yapraklar renk değiştirir.|The leaves change colour in autumn.
river|nehir|Nehir kasabanın içinden geçiyor.|The river runs through the town.
stream|dere|Dereyi küçük bir köprüden geçtik.|We crossed the stream on a small bridge.
lake|göl|Göl kenarında kahvaltı yaptık.|We had breakfast by the lake.
pond|gölet|Gölette üç ördek yüzüyordu.|Three ducks were swimming in the pond.
entrance|giriş|Müzenin girişi meydanın karşısında.|The museum entrance is across from the square.
exit|çıkış|Çıkış merdivenin hemen yanında.|The exit is right next to the stairs.
lift|asansör|Dördüncü kata asansörle çıktık.|We took the lift to the fourth floor.
shop|dükkân|Dükkân dokuzdan önce açılmıyor.|The shop doesn't open before nine.
quietly|sessizce|Bebek uyurken odaya sessizce girdik.|We entered the room quietly while the baby was asleep.
easily|kolayca|Haritayla istasyonu kolayca bulduk.|We found the station easily with the map.
suddenly|aniden|Işıklar aniden söndü.|The lights suddenly went out.
finally|sonunda|Sonunda kayıp anahtarı bulduk.|We finally found the missing key.
follow|takip etmek|İstasyona giden tabelaları takip et.|Follow the signs to the station.
cross|karşıya geçmek|Nehri küçük bir köprüden geçtik.|We crossed the river on a small bridge.
turn|dönmek|Kafeden hemen sonra sola dön.|Turn left just after the cafe.
move|taşımak, hareket ettirmek|Masayı pencerenin yanına taşıyalım.|Let's move the table next to the window.
know|bilmek|İstasyonun yolunu biliyorum.|I know the way to the station.
understand|anlamak|Son soruyu anlamadım.|I didn't understand the last question.
learn|öğrenmek|Her gün birkaç yeni kelime öğreniyorum.|I learn a few new words every day.
teach|öğretmek|Bana bisiklete binmeyi babam öğretti.|My father taught me how to ride a bike.
decide|karar vermek|Trenle gitmeye karar verdik.|We decided to go by train.
offer|teklif etmek|Bana bir fincan çay teklif etti.|She offered me a cup of tea.
accept|kabul etmek|Yeni iş teklifini kabul ettim.|I accepted the new job offer.
allow|izin vermek|Kütüphane ziyaretçilerin içeride fotoğraf çekmesine izin veriyor.|The library allows visitors to take photos inside.
fair|adil|Her takıma aynı süreyi vermek adil.|It's fair to give each team the same amount of time.
patiently|sabırla|Çocuklar sırada sabırla bekledi.|The children waited patiently in line.
friendly|cana yakın|Yeni öğretmenimiz çok cana yakın.|Our new teacher is very friendly.
happy|mutlu|Onu gördüğüme çok mutlu oldum.|I was very happy to see her.
fork|çatal|Makarnayı çatalla yedi.|She ate the pasta with a fork.
knife|bıçak|Ekmeği kesmek için keskin bir bıçak lazım.|We need a sharp knife to cut the bread.
pan|tava|Yumurtaları tavada pişiriyorum.|I'm cooking the eggs in a pan.
pot|tencere|Su tencerede kaynıyor.|The water is boiling in the pot.
fig|incir|Bahçedeki incirler bu hafta olgunlaştı.|The figs in the garden ripened this week.
fruit|meyve|Ara öğünde genelde meyve yerim.|I usually eat fruit as a snack.
vegetable|sebze|Bu çorba birkaç farklı sebze içeriyor.|This soup contains several different vegetables.
carrot|havuç|Çorbaya rendelenmiş havuç koydum.|I put grated carrot in the soup.
glasses|gözlük|Gözlüğümü takmadan okuyamıyorum.|I can't read without my glasses.
sunglasses|güneş gözlüğü|Plaja giderken güneş gözlüğünü unutma.|Don't forget your sunglasses when you go to the beach.
foot|ayak|Sağ ayağım uzun yürüyüşten sonra ağrıdı.|My right foot hurt after the long walk.
toe|ayak parmağı|Ayak parmağımı sandalyeye çarptım.|I hit my toe on the chair.
skin|cilt|Kışın cildim çok kuruyor.|My skin gets very dry in winter.
bone|kemik|Köpek bahçede bir kemik buldu.|The dog found a bone in the garden.
people|insanlar|İnsanlar parka doğru yürüyordu.|People were walking towards the park.
crowd|kalabalık|İstasyonda büyük bir kalabalık toplandı.|A large crowd gathered at the station.
team|takım|Takımımız yeni bir antrenörle çalışıyor.|Our team is working with a new coach.
member|üye|Kütüphaneye üye olmak ücretsiz.|It's free to become a member of the library.
result|sonuç|Sınav sonuçları yarın açıklanacak.|The exam results will be announced tomorrow.
goal|hedef|Bu ayki hedefim üç kitap okumak.|My goal this month is to read three books.
progress|ilerleme|İki haftada iyi ilerleme kaydettin.|You've made good progress in two weeks.
effort|çaba|İyi bir sunum hazırlamak çaba gerektirir.|Preparing a good presentation takes effort.
magazine|dergi|Beklerken bir dergiye göz attım.|I looked through a magazine while I waited.
article|makale|Yerel yemekler hakkında bir makale okudum.|I read an article about local food.
news|haberler|Sabah haberlerini radyoda dinledik.|We listened to the morning news on the radio.
library|kütüphane|Kütüphane cumartesi öğleye kadar açık.|The library is open until noon on Saturday.
winter|kış|Bu kış çok az kar yağdı.|We had very little snow this winter.
sunrise|gün doğumu|Gün doğumunu tepeden izledik.|We watched the sunrise from the hill.
sunset|gün batımı|Gün batımında sahile yürüdük.|We walked to the beach at sunset.
weather|hava durumu|Piknikten önce hava durumuna bakalım.|Let's check the weather before the picnic.
sea|deniz|Bugün deniz yüzmek için çok soğuk.|The sea is too cold for swimming today.
ocean|okyanus|Uçaktan okyanusu görebiliyorduk.|We could see the ocean from the plane.
beach|plaj|Sabah erken saatte plaj boştu.|The beach was empty early in the morning.
coast|sahil, kıyı|Sahil boyunca küçük kasabalar var.|There are small towns along the coast.
supermarket|süpermarket|Süpermarkette süt almayı unuttum.|I forgot to buy milk at the supermarket.
mall|alışveriş merkezi|Alışveriş merkezinde yeni bir sinema açıldı.|A new cinema opened in the mall.
bank|banka|Para yatırmak için bankaya gittim.|I went to the bank to deposit some money.
cash|nakit|Yanında nakit var mı?|Do you have any cash on you?
especially|özellikle|Özellikle yazın burada çok turist oluyor.|There are many tourists here, especially in summer.
probably|muhtemelen|Yarın muhtemelen evde çalışırım.|I'll probably work from home tomorrow.
maybe|belki|Belki hafta sonu görüşürüz.|Maybe we'll see each other this weekend.
actually|aslında|Aslında bugün çalışmıyorum.|I'm actually not working today.
carry|taşımak|Kutuları yukarı taşımama yardım et.|Help me carry the boxes upstairs.
bring|getirmek|Akşam yemeğine bir salata getirir misin?|Could you bring a salad to dinner?
take|almak, götürmek|Köpeği parka götüreceğim.|I'll take the dog to the park.
put|koymak|Anahtarını çekmeceye koy.|Put your key in the drawer.
study|ders çalışmak|Sınav için kütüphanede ders çalışıyorum.|I'm studying for the exam in the library.
thank|teşekkür etmek|Yardımı için ona teşekkür ettim.|I thanked him for his help.
apologise|özür dilemek|Geç kaldığım için özür diledim.|I apologised for being late.
laugh|gülmek|Hepimiz şakasına güldük.|We all laughed at her joke.
cry|ağlamak|Bebek aç olduğu için ağladı.|The baby cried because he was hungry.
sad|üzgün|Arkadaşım taşındığı için üzgünüm.|I'm sad because my friend moved away.
angry|kızgın|Ona kızgındım ama sakin kaldım.|I was angry with him, but I stayed calm.
afraid|korkmuş|Köpek gök gürültüsünden korkuyor.|The dog is afraid of thunder.
nervous|gergin|Sunumdan önce gergindim.|I was nervous before the presentation.
lid|kapak|Tencerenin kapağını açık bırak.|Leave the lid off the pot.
oven|fırın|Kek fırından yeni çıktı.|The cake just came out of the oven.
stove|ocak|Çıkmadan önce ocağı kapattın mı?|Did you turn off the stove before leaving?
fridge|buzdolabı|Kalan yemeği buzdolabına koy.|Put the leftovers in the fridge.
potato|patates|Patatesleri fırına vermeden önce yıka.|Wash the potatoes before putting them in the oven.
tomato|domates|Salata için iki domates doğra.|Chop two tomatoes for the salad.
cucumber|salatalık|Sandviçime birkaç dilim salatalık koydum.|I put a few slices of cucumber in my sandwich.
onion|soğan|Soğan doğrarken gözlerim yaşardı.|My eyes watered while I chopped the onion.
muscle|kas|Egzersizden sonra kaslarım ağrıdı.|My muscles ached after the exercise.
heart|kalp|Korkudan kalbim hızlı atıyordu.|My heart was beating fast because I was scared.
brain|beyin|Uyku beynin dinlenmesine yardımcı olur.|Sleep helps the brain rest.
blood|kan|Hemşire kan örneği aldı.|The nurse took a blood sample.
group|grup|Bir grup öğrenci müzeyi gezdi.|A group of students visited the museum.
leader|lider|Grup lideri bize rotayı anlattı.|The group leader explained the route to us.
teacher|öğretmen|Öğretmen soruyu tahtaya yazdı.|The teacher wrote the question on the board.
student|öğrenci|Bu öğrenci her derste not alıyor.|This student takes notes in every lesson.
practice|alıştırma, pratik|Düzenli pratikle daha rahat konuşuyorum.|I speak more confidently with regular practice.
experience|deneyim|Kalabalık gruplarla çalışma deneyimim var.|I have experience working with large groups.
skill|beceri|Yemek yapmak faydalı bir beceri.|Cooking is a useful skill.
university|üniversite|Üniversiteye trenle gidiyorum.|I take the train to university.
college|yüksekokul|Kardeşim bir yüksekokulda tasarım okuyor.|My sister studies design at a college.
board|tahta|Yeni kelimeleri tahtaya yazdı.|He wrote the new words on the board.
chalk|tebeşir|Kaldırıma tebeşirle bir kedi çizdi.|She drew a cat on the pavement with chalk.
sun|güneş|Güneş bulutların arasından çıktı.|The sun came out from behind the clouds.
moon|ay (gök cismi)|Bu gece ay çok parlak.|The moon is very bright tonight.
star|yıldız|Köyde geceleri birçok yıldız görünüyor.|You can see many stars at night in the village.
sky|gökyüzü|Gökyüzü öğleden sonra açıldı.|The sky cleared in the afternoon.
island|ada|Adaya vapurla gittik.|We took the ferry to the island.
wave|dalga|Büyük bir dalga ayakkabılarımı ıslattı.|A big wave soaked my shoes.
waterfall|şelale|Şelalenin sesini uzaktan duyduk.|We heard the waterfall from a distance.
desert|çöl|Çölde geceler soğuk olabilir.|Nights in the desert can be cold.
card|kart|Ödemeyi kartla yaptım.|I paid by card.
price|fiyat|Etikette fiyat yazmıyordu.|There was no price on the label.
receipt|fiş (alışveriş)|İade için fişi sakla.|Keep the receipt for the return.
discount|indirim|Öğrenciler yüzde on indirim alıyor.|Students get a ten percent discount.
instead|onun yerine|Otobüs doluydu, onun yerine yürüdük.|The bus was full, so we walked instead.
even|bile|Küçük kardeşim bile bu soruyu çözdü.|Even my little brother solved this problem.
also|ayrıca, de|Bu müzede ayrıca küçük bir kafe var.|This museum also has a small cafe.
only|sadece|Çantamda sadece bir defter var.|There's only a notebook in my bag.
pick|seçmek, toplamak|Bahçeden birkaç çilek topladık.|We picked a few strawberries from the garden.
drop|düşürmek|Telefonumu koltuğun altına düşürdüm.|I dropped my phone under the seat.
lift up|yukarı kaldırmak|Kutuyu kaldırınca yerdeki kâğıt ortaya çıktı.|She lifted up the box and uncovered the paper on the floor.
hold|tutmak|Çantamı bir dakika tutar mısın?|Could you hold my bag for a minute?
worry|endişelenmek|Sınav için boşuna endişelenmişim.|I worried about the exam for no reason.
relax|rahatlamak, gevşemek|Bir fincan çay içip rahatladım.|I had a cup of tea and relaxed.
sleep|uyumak|Otobüste iki saat uyudum.|I slept for two hours on the bus.
wake|uyanmak, uyandırmak|Gök gürültüsü bizi uyandırdı.|The thunder woke us up.
excited|heyecanlı|Yeni okuluna başlamak için heyecanlı.|She's excited to start at her new school.
bored|sıkılmış|Beklerken sıkıldık ve yürüyüşe çıktık.|We got bored while waiting and went for a walk.
proud|gururlu|Kızım ilk tablosuyla gurur duyuyor.|My daughter is proud of her first painting.
surprised|şaşırmış|Onu istasyonda görünce şaşırdım.|I was surprised to see him at the station.
freezer|dondurucu|Dondurucuda biraz bezelye var.|There are some peas in the freezer.
sink|lavabo|Kirli tabakları lavaboya bıraktım.|I left the dirty plates in the sink.
tap|musluk|Dişlerini fırçalarken musluğu kapat.|Turn off the tap while you brush your teeth.
kettle|su ısıtıcısı|Su ısıtıcısına biraz daha su ekle.|Add some more water to the kettle.
garlic|sarımsak|Sosa iki diş sarımsak ekle.|Add two cloves of garlic to the sauce.
pepper|biber|Kırmızı biberleri fırında közledim.|I roasted the red peppers in the oven.
mushroom|mantar|Omlete mantar eklemek ister misin?|Would you like to add mushrooms to the omelet?
cabbage|lahana|Lahanayı ince ince doğra.|Slice the cabbage thinly.
voice|ses (insan)|Kalabalıkta sesini duyamadım.|I couldn't hear your voice in the crowd.
smile|gülümseme|Yüzünde kocaman bir gülümseme vardı.|There was a big smile on her face.
tear|gözyaşı|Yanağından bir gözyaşı süzüldü.|A tear rolled down her cheek.
health|sağlık|Düzenli yürüyüş sağlık için iyidir.|Regular walking is good for your health.
classmate|sınıf arkadaşı|Sınıf arkadaşımla ödev hakkında konuştum.|I talked to my classmate about the homework.
colleague|iş arkadaşı|Bir iş arkadaşım sunumu hazırlamama yardım etti.|A colleague helped me prepare the presentation.
boss|patron|Patronum haftaya izinli olacak.|My boss will be away next week.
manager|müdür|Mağaza müdürü sorunu hemen çözdü.|The store manager solved the problem right away.
ruler|cetvel|Cetvelle düz bir çizgi çek.|Draw a straight line with a ruler.
eraser|silgi|Yanlış numarayı silgiyle sildim.|I rubbed out the wrong number with an eraser.
map|harita|Yürüyüş yolunu haritada bulduk.|We found the walking trail on the map.
picture|resim|Çocuk bir ağaç resmi çizdi.|The child drew a picture of a tree.
cloud|bulut|Dağların üstünde koyu bulutlar var.|There are dark clouds above the mountains.
rain|yağmur|Yağmur başlayınca içeri girdik.|We went inside when the rain started.
snow|kar|Arabadan karı temizledik.|We cleared the snow off the car.
ice|buz|Kaldırımda ince bir buz tabakası var.|There's a thin layer of ice on the pavement.
cave|mağara|Yağmur başlayınca mağaranın girişine sığındık.|We sheltered at the entrance to the cave when it started to rain.
animal|hayvan|Yolun kenarında küçük bir hayvan gördük.|We saw a small animal at the side of the road.
pet|evcil hayvan|Apartmanda evcil hayvan besliyor musun?|Do you keep a pet in your flat?
cat|kedi|Kedi güneşli pencerenin önünde uyuyor.|The cat is sleeping by the sunny window.
sale|indirimli satış|Mağazanın indirimli satışı cuma günü başlıyor.|The shop's sale starts on Friday.
cost|maliyet|Tamirin maliyeti beklediğimizden düşüktü.|The cost of the repair was lower than we expected.
budget|bütçe|Bu tatil için küçük bir bütçe ayırdık.|We set aside a small budget for this holiday.
rent|kira|Kirayı her ayın başında ödüyorum.|I pay the rent at the beginning of each month.
both|her ikisi de|Her iki cevap da doğru.|Both answers are correct.
either|ikisinden biri|İki yoldan birini seçebilirsin.|You can take either road.
neither|ikisinden hiçbiri|İki anahtar da kapıyı açmadı.|Neither key opened the door.
each|her biri|Her öğrenciye bir kalem verdim.|I gave each student a pen.
push|itmek|Kapıyı hafifçe it.|Push the door gently.
pull|çekmek|Sandalyeyi biraz geriye çek.|Pull the chair back a little.
catch|yakalamak|Topu iki eliyle yakaladı.|She caught the ball with both hands.
throw|atmak, fırlatmak|Topu bana atar mısın?|Could you throw me the ball?
dream|rüya görmek|Dün gece denizle ilgili bir rüya gördüm.|I dreamed about the sea last night.
worried|endişeli|Çok geç kaldın, senin için endişelendim.|You were very late, and I was worried about you.
calm|sakin|Çok gürültü vardı ama sakin kaldı.|It was very noisy, but she stayed calm.
comfortable|rahat|Bu ayakkabılar uzun yürüyüş için rahat.|These shoes are comfortable for long walks.
new|yeni|Sokağımızda yeni bir kitapçı açıldı.|A new bookshop opened on our street.
kitchen|mutfak|Mutfaktan güzel bir koku geliyor.|A lovely smell is coming from the kitchen.
bathroom|banyo|Banyo koridorun sonunda.|The bathroom is at the end of the hall.
bedroom|yatak odası|Yatak odası sabahları güneş alıyor.|The bedroom gets the morning sun.
hallway|koridor|Montunu koridordaki askıya as.|Hang your coat on the hook in the hallway.
lettuce|marul|Marul yapraklarını iyice yıka.|Wash the lettuce leaves well.
spinach|ıspanak|Bugün pazarda taze ıspanak vardı.|There was fresh spinach at the market today.
corn|mısır|Salataya biraz haşlanmış mısır koyduk.|We put some boiled corn in the salad.
bean|fasulye|Fasulyeleri bir gece suda beklet.|Soak the beans in water overnight.
illness|hastalık|Bir hastalık nedeniyle işe ara verdi.|She took a break from work because of an illness.
cold|soğuk algınlığı|Soğuk algınlığım yüzünden evde kaldım.|I stayed home because I had a cold.
cough|öksürük|Öksürüğüm gece daha kötü oluyor.|My cough gets worse at night.
fever|ateş (hastalık)|Dün gece ateşim vardı.|I had a fever last night.
worker|işçi|İşçiler kaldırımda çalışıyordu.|The workers were working on the pavement.
driver|sürücü|Sürücü kırmızı ışıkta durdu.|The driver stopped at the red light.
passenger|yolcu|Son yolcu trenden indi.|The last passenger got off the train.
farmer|çiftçi|Çiftçi bu yıl buğday ekti.|The farmer planted wheat this year.
photo|fotoğraf|Köprünün önünde bir fotoğraf çektik.|We took a photo in front of the bridge.
camera|fotoğraf makinesi|Fotoğraf makinemi yürüyüşe götürdüm.|I took my camera on the walk.
film|film|Dün akşam kısa bir film izledik.|We watched a short film last night.
music|müzik|Yemek yaparken müzik dinlerim.|I listen to music while I cook.
wind|rüzgâr|Rüzgâr şapkamı uçurdu.|The wind blew my hat away.
storm|fırtına|Fırtına sırasında bütün pencereleri kapattık.|We closed all the windows during the storm.
thunder|gök gürültüsü|Uzakta gök gürültüsü duyduk.|We heard thunder in the distance.
lightning|şimşek|Şimşek bir an için gökyüzünü aydınlattı.|Lightning lit up the sky for a moment.
dog|köpek|Köpeğim sabahları beni yürüyüşe çıkarıyor.|My dog takes me out for a walk in the mornings.
bird|kuş|Penceremizin önüne küçük bir kuş kondu.|A small bird landed outside our window.
duck|ördek|Ördek yavrularıyla birlikte yüzüyordu.|The duck was swimming with its ducklings.
hen|tavuk (dişi)|Tavuk sabah bir yumurta yumurtladı.|The hen laid an egg in the morning.
money|para|Yolculuk için biraz para biriktirdim.|I saved some money for the trip.
change|para üstü|Kasiyer para üstünü verdi.|The cashier gave me my change.
cashier|kasiyer|Kasiyer alışveriş poşeti isteyip istemediğimi sordu.|The cashier asked if I wanted a bag.
queue|kuyruk (sıra)|Fırının önünde uzun bir kuyruk vardı.|There was a long queue outside the bakery.
every|her|Her pazartesi yüzmeye giderim.|I go swimming every Monday.
several|birkaç|Rafta birkaç boş kutu var.|There are several empty boxes on the shelf.
many|çok sayıda|Bahçede çok sayıda kuş var.|There are many birds in the garden.
few|az sayıda|O saatte sokakta az insan vardı.|There were few people on the street at that hour.
hit|vurmak, çarpmak|Top pencereye çarptı.|The ball hit the window.
kick|tekmelemek, ayakla vurmak|Topa çok sert vurma.|Don't kick the ball too hard.
climb|tırmanmak|Çocuk merdivenden çatıya tırmandı.|The child climbed the ladder to the roof.
fall|düşmek|Yağmurda kayıp düştüm.|I slipped and fell in the rain.
old|eski, yaşlı|Eski telefonum hâlâ çalışıyor.|My old phone still works.
young|genç|Genç bir adam bavulumu taşımama yardım etti.|A young man helped me carry my suitcase.
large|büyük, geniş|Otelde büyük bir yemek salonu var.|The hotel has a large dining room.
small|küçük|Balkona küçük bir masa koyduk.|We put a small table on the balcony.
floor|zemin|Islak zemin kaygan olabilir.|The wet floor may be slippery.
ceiling|tavan|Tavana yeni bir lamba taktık.|We put a new light on the ceiling.
wall|duvar|Duvara aile fotoğrafımızı astık.|We hung our family photo on the wall.
roof|çatı|Yağmur çatıya vuruyordu.|The rain was hitting the roof.
pea|bezelye|Pilava bir avuç bezelye ekledim.|I added a handful of peas to the rice.
lentil|mercimek|Annem kırmızı mercimek çorbası yaptı.|My mother made red lentil soup.
rice|pirinç|Pirinci pişirmeden önce durula.|Rinse the rice before cooking it.
pasta|makarna|Makarnayı domates sosuyla servis ettim.|I served the pasta with tomato sauce.
pain|ağrı|Dizimde hafif bir ağrı var.|I have a slight pain in my knee.
headache|baş ağrısı|Uzun toplantıdan sonra baş ağrım başladı.|I got a headache after the long meeting.
medicine|ilaç|İlacını yemekten sonra aldı.|She took her medicine after the meal.
bandage|bandaj|Hemşire yaraya temiz bir bandaj sardı.|The nurse put a clean bandage on the wound.
baker|fırıncı|Fırıncı daha gün doğmadan çalışmaya başlıyor.|The baker starts work before sunrise.
artist|sanatçı|Sanatçı resimlerini küçük bir galeride sergiledi.|The artist showed her paintings in a small gallery.
writer|yazar|Yazar kitabını imzaladı.|The writer signed her book.
singer|şarkıcı|Şarkıcı son şarkısını seyirciyle birlikte söyledi.|The singer sang her last song with the audience.
song|şarkı|Bu şarkıyı ilk kez radyoda duydum.|I first heard this song on the radio.
guitar|gitar|Hafta sonları gitar çalıyorum.|I play the guitar on weekends.
piano|piyano|Piyano çalmayı ablasından öğrendi.|He learned to play the piano from his older sister.
dance|dans etmek|Arkadaşlarım düğünde saatlerce dans etti.|My friends danced for hours at the wedding.
fog|sis|Sis yüzünden köprüyü göremedik.|We couldn't see the bridge because of the fog.
rainbow|gökkuşağı|Yağmurdan sonra bir gökkuşağı gördük.|We saw a rainbow after the rain.
temperature|sıcaklık|Gece sıcaklık sıfırın altına düştü.|The temperature dropped below zero at night.
shade|gölge (güneş almayan yer)|Öğle sıcağında gölgede oturduk.|We sat in the shade in the midday heat.
rooster|horoz|Horoz gün doğmadan ötmeye başladı.|The rooster started crowing before sunrise.
horse|at|Çiftlikte kahverengi bir at gördük.|We saw a brown horse on the farm.
cow|inek|İnekler tarlada otluyordu.|The cows were grazing in the field.
sheep|koyun|Koyunlar tepenin arkasında toplandı.|The sheep gathered behind the hill.
counter|tezgâh|Anahtarı resepsiyon tezgâhına bıraktım.|I left the key on the reception counter.
station|istasyon|İstasyonda arkadaşımı bekledim.|I waited for my friend at the station.
platform|peron|Tren ikinci perondan kalkacak.|The train will leave from platform two.
bus|otobüs|Otobüs az önce duraktan ayrıldı.|The bus just left the stop.
another|bir tane daha, başka bir|Bir fincan daha çay ister misin?|Would you like another cup of tea?
different|farklı|Bu kez farklı bir yol seçtik.|We chose a different route this time.
same|aynı|İkimiz de aynı kitapçıya gittik.|We both went to the same bookshop.
first|ilk|İlk otobüs altıda kalkıyor.|The first bus leaves at six.
rise|yükselmek|Su seviyesi gece boyunca yükseldi.|The water level rose overnight.
sit|oturmak|Gel, pencerenin yanına otur.|Come and sit by the window.
stand|ayakta durmak|Trende ayakta durmak zorunda kaldım.|I had to stand on the train.
wait|beklemek|Seni kafenin dışında bekleyeceğim.|I'll wait for you outside the cafe.
short|kısa|Eve gitmeden önce kısa bir yürüyüş yaptık.|We took a short walk before going home.
long|uzun|İstasyonda uzun bir kuyruk vardı.|There was a long queue at the station.
wide|geniş|Kutuyu geniş kapıdan taşıdık.|We carried the box through the wide door.
narrow|dar|Karşımıza dar bir köprü çıktı.|We came to a narrow bridge.
stairs|merdiven|Asansör bozuk, merdivenleri kullan.|The lift is broken, so take the stairs.
balcony|balkon|Kahvaltıyı balkonda yaptık.|We had breakfast on the balcony.
garden|bahçe|Bahçeye domates diktik.|We planted tomatoes in the garden.
yard|avlu|Çocuklar arka avluda oynuyor.|The children are playing in the back yard.
noodle|erişte|Çorbaya biraz erişte koydum.|I put some noodles in the soup.
soup|çorba|Yağmurlu bir günde sıcak çorba içtik.|We had hot soup on a rainy day.
salad|salata|Akşam yemeğinin yanında salata yedik.|We had salad with dinner.
sandwich|sandviç|Yola çıkmadan önce bir sandviç yaptım.|I made a sandwich before we left.
doctor|doktor|Doktor bol bol dinlenmemi söyledi.|The doctor told me to get plenty of rest.
nurse|hemşire|Hemşire tansiyonumu ölçtü.|The nurse checked my blood pressure.
dentist|diş hekimi|Diş hekiminden pazartesiye randevu aldım.|I made an appointment with the dentist for Monday.
patient|hasta (isim)|Hasta bekleme odasında oturuyordu.|The patient was sitting in the waiting room.
actor|oyuncu|Bu oyuncuyu daha önce bir dizide izlemiştim.|I'd seen this actor in a series before.
engineer|mühendis|Mühendis köprünün planını inceledi.|The engineer reviewed the plans for the bridge.
mechanic|tamirci|Tamirci arabadaki sesi dinledi.|The mechanic listened to the noise in the car.
carpenter|marangoz|Marangoz bize ahşap bir raf yaptı.|The carpenter made us a wooden shelf.
game|oyun|Çocuklar yemekten sonra bir oyun oynadı.|The children played a game after dinner.
sport|spor|Kışın da spor yapmak istiyorum.|I want to do sport in the winter too.
football|futbol|Pazar günleri parkta futbol oynuyoruz.|We play football in the park on Sundays.
basketball|basketbol|Kardeşim okulda basketbol oynuyor.|My brother plays basketball at school.
shadow|gölge (yansıyan siluet)|Ağacın gölgesi duvara düşüyordu.|The tree's shadow fell on the wall.
light|ışık|Sabah ışığı odayı doldurdu.|The morning light filled the room.
dark|karanlık|Bu sokak geceleri çok karanlık.|This street is very dark at night.
warm|ılık, sıcak|Ilık bir yaz akşamıydı.|It was a warm summer evening.
goat|keçi|Keçi çitin üstüne tırmandı.|The goat climbed onto the fence.
pig|domuz|Domuz çamurda yuvarlandı.|The pig rolled in the mud.
rabbit|tavşan|Tavşan çalının altına saklandı.|The rabbit hid under the bush.
mouse|fare|Küçük bir fare duvarın dibinden geçti.|A small mouse ran along the wall.
stationery|kırtasiye malzemeleri|Okul için kırtasiye malzemeleri aldım.|I bought some stationery for school.
train|tren|Tren tünelden yavaşça çıktı.|The train came slowly out of the tunnel.
tram|tramvay|Müzenin önüne kadar tramvayla gittik.|We took the tram right to the front of the museum.
subway|metro|İşe metroyla gitmek daha hızlı.|It's faster to take the subway to work.
last|son|Son dilim keki kardeşim yedi.|My sister ate the last slice of cake.
next|sonraki|Bir sonraki tren saat kaçta?|What time is the next train?
previous|önceki|Önceki sayfada bir harita var.|There's a map on the previous page.
before|önce|Evden çıkmadan önce pencereleri kapat.|Close the windows before you leave home.
start|başlamak|Film birkaç dakika içinde başlıyor.|The film starts in a few minutes.
finish|bitirmek|Kitabı dün gece bitirdim.|I finished the book last night.
end|sona ermek|Konser saat onda sona erdi.|The concert ended at ten.
continue|devam etmek|Yağmura rağmen yürümeye devam ettik.|We continued walking despite the rain.
high|yüksek|Üst raf çocuklar için çok yüksek.|The top shelf is too high for children.
low|alçak, düşük|Pencerenin önüne alçak bir dolap koyduk.|We put a low cupboard in front of the window.
deep|derin|Göl kıyıdan uzakta çok derin.|The lake is very deep away from the shore.
shallow|sığ|Çocuklar havuzun sığ kısmında oynadı.|The children played in the shallow end of the pool.
garage|garaj|Bisikleti garaja koydum.|I put the bike in the garage.
fence|çit|Kedi çitin üstünde oturuyor.|The cat is sitting on the fence.
gate|bahçe kapısı|Köpek çıkmasın diye bahçe kapısını kapat.|Close the gate so the dog doesn't get out.
shelf|raf|Sözlük üst rafta duruyor.|The dictionary is on the top shelf.
cake|kek|Limonlu kekten bir dilim aldım.|I took a slice of lemon cake.
cookie|kurabiye|Fırından yeni çıkan kurabiyeler güzel kokuyor.|The cookies fresh from the oven smell good.
chocolate|çikolata|Tatlıya biraz bitter çikolata rendeledim.|I grated some dark chocolate over the dessert.
honey|bal|Ilık sütüme bir kaşık bal koydum.|I put a spoonful of honey in my warm milk.
hospital|hastane|Hastaneye otobüsle gittik.|We went to the hospital by bus.
pharmacy|eczane|Eczane sekizde kapanıyor.|The pharmacy closes at eight.
appointment|randevu|Yarın sabah bir randevum var.|I have an appointment tomorrow morning.
rest|dinlenmek|Yolculuktan sonra biraz dinlenmek istiyorum.|I want to rest a little after the journey.
guide|rehber|Rehber bizi müzenin arka bahçesine götürdü.|The guide took us to the garden behind the museum.
tourist|turist|Bir turist istasyonun yerini sordu.|A tourist asked where the station was.
visitor|ziyaretçi|Müze bugün çok sayıda ziyaretçi ağırladı.|The museum welcomed many visitors today.
owner|işletme sahibi|Kafenin sahibi bizi adıyla tanıyor.|The cafe owner knows us by name.
volleyball|voleybol|Sahilde voleybol oynadık.|We played volleyball on the beach.
tennis|tenis|Tenise yeni başladım.|I've just started playing tennis.
coach|antrenör|Antrenör maçtan önce takımla konuştu.|The coach spoke to the team before the match.
player|oyuncu (spor)|Takıma yeni bir oyuncu katıldı.|A new player joined the team.
cool|serin|Bodrum yazın bile serin kalıyor.|The basement stays cool even in summer.
hot|çok sıcak|Kahve hâlâ içilemeyecek kadar sıcak.|The coffee is still too hot to drink.
wet|ıslak|Islak montumu kapının yanına astım.|I hung my wet coat by the door.
dry|kuru|Çamaşırlar artık kuru.|The laundry is dry now.
squirrel|sincap|Sincap elindeki cevizi bırakmadı.|The squirrel held on to its walnut.
fox|tilki|Gün batımında bir tilki gördük.|We saw a fox at sunset.
wolf|kurt|Uzaktan bir kurt uludu.|A wolf howled in the distance.
bear|ayı|Ayı ormanın kenarında yiyecek arıyordu.|The bear was looking for food at the edge of the forest.
taxi|taksi|Yağmur başlayınca taksiye bindik.|We took a taxi when it started to rain.
car|araba|Arabayı okulun yanına park ettim.|I parked the car next to the school.
bicycle|bisiklet|Bisikleti bahçe kapısına kilitledim.|I locked my bicycle to the garden gate.
motorcycle|motosiklet|Motosikletini evin önüne bıraktı.|He left his motorcycle in front of the house.
after|sonra|Yemekten sonra yürüyüşe çıktık.|We went for a walk after dinner.
during|sırasında|Film sırasında telefonum çaldı.|My phone rang during the film.
until|kadar (zaman)|Kütüphane saat sekize kadar açık.|The library is open until eight.
since|beri|Pazartesiden beri burada çalışıyorum.|I've worked here since Monday.
happen|olmak, meydana gelmek|Kazanın nasıl olduğunu kimse bilmiyor.|Nobody knows how the accident happened.
open|açmak|Kapıyı açar mısın?|Could you open the door?
close|kapatmak|Uyumadan önce pencereyi kapattım.|I closed the window before going to sleep.
cover|örtmek|Kâseyi temiz bir bezle ört.|Cover the bowl with a clean cloth.
heavy|ağır|Bu bavulu tek başıma taşıyamam, çok ağır.|I can't carry this suitcase alone. It's too heavy.
lightweight|hafif (ağırlık)|Yürüyüş için hafif bir ceket aldım.|I bought a lightweight jacket for hiking.
fast|hızlı|En hızlı tren iki saat sürüyor.|The fastest train takes two hours.
slow|yavaş|İnternet bugün çok yavaş.|The internet is very slow today.
drawer|çekmece|Pilleri en üst çekmeceye koydum.|I put the batteries in the top drawer.
cupboard|dolap|Bardaklar lavabonun üstündeki dolapta.|The glasses are in the cupboard above the sink.
wardrobe|gardırop|Gardıropta bir askı daha var.|There's another hanger in the wardrobe.
sofa|kanepe|Film izlerken kanepede uyuyakaldım.|I fell asleep on the sofa while watching a film.
jam|reçel|Ekmeğime çilek reçeli sürdüm.|I spread strawberry jam on my bread.
ice cream|dondurma|Dondurma güneşte hızla eridi.|The ice cream melted quickly in the sun.
dessert|tatlı|Tatlıyı iki kişi paylaştık.|We shared the dessert.
breakfast|kahvaltı|Bugün kahvaltıyı erken yaptık.|We had breakfast early today.
exercise|egzersiz|Bu egzersizi her sabah yapıyorum.|I do this exercise every morning.
breathe|nefes almak|Yavaşça nefes al ve gevşe.|Breathe slowly and relax.
hurt|acımak|Çok yürüyünce ayaklarım acıyor.|My feet hurt when I walk a lot.
heal|iyileşmek|Küçük kesik birkaç günde iyileşti.|The small cut healed in a few days.
employee|çalışan|Her çalışana bir kimlik kartı verildi.|Each employee was given an ID card.
volunteer|gönüllü|Gönüllüler kıyıda çöp topladı.|Volunteers picked up litter along the shore.
police officer|polis memuru|Polis memuru trafiği yönlendirdi.|The police officer directed traffic.
firefighter|itfaiyeci|İtfaiyeci kediyi ağaçtan indirdi.|The firefighter got the cat down from the tree.
match|maç|Maç yağmur yüzünden ertelendi.|The match was postponed because of rain.
score|skor|Maçın sonunda skor ikiye birdi.|The score was two to one at the end of the match.
race|yarış|Yarışı iki saniye farkla kazandı.|She won the race by two seconds.
winner|kazanan|Yarışmanın kazananı bir bisiklet aldı.|The winner of the competition got a bicycle.
sunny|güneşli|Güneşli havada dışarıda kahvaltı ettik.|We had breakfast outside in the sunny weather.
cloudy|bulutlu|Sabah hava bulutluydu ama yağmur yağmadı.|It was cloudy in the morning, but it didn't rain.
windy|rüzgârlı|Sahilde hava çok rüzgârlıydı.|It was very windy at the beach.
rainy|yağmurlu|Yağmurlu bir günde evde kaldık.|We stayed home on a rainy day.
deer|geyik|Geyik yolu geçip ağaçların arasına girdi.|The deer crossed the road and went into the trees.
lion|aslan|Aslan gölgede dinleniyordu.|The lion was resting in the shade.
elephant|fil|Fil hortumuyla su içti.|The elephant drank water with its trunk.
monkey|maymun|Maymun ağaçtan ağaca sıçradı.|The monkey jumped from tree to tree.
truck|kamyon|Büyük bir kamyon yolu kapattı.|A large truck blocked the road.
boat|tekne|Gölü küçük bir tekneyle geçtik.|We crossed the lake in a small boat.
ship|gemi|Gemi sabah limana ulaştı.|The ship reached the harbour in the morning.
ferry|vapur|Son vapura yetiştik.|We caught the last ferry.
while|iken|Ben yemek yaparken o masayı kurdu.|She set the table while I cooked.
because|çünkü|Evde kaldık çünkü hava çok soğuktu.|We stayed home because it was very cold.
although|-mesine rağmen|Yağmur yağmasına rağmen yürüdük.|We walked although it was raining.
unless|-medikçe|Yağmur yağmadıkça dışarıda yemek yiyeceğiz.|We'll eat outside unless it rains.
hide|saklanmak, saklamak|Çocuklar perdenin arkasına saklandı.|The children hid behind the curtain.
cheap|ucuz|İstasyonda ucuz bir yemek yedik.|We had a cheap meal at the station.
expensive|pahalı|Bu restoran bizim için fazla pahalı.|This restaurant is too expensive for us.
free|ücretsiz|Müzeye pazar günleri giriş ücretsiz.|Entry to the museum is free on Sundays.
available|mevcut, müsait|Bu akşam boş bir masa var mı?|Is there a table available this evening?
bed|yatak|Yataktan kalkmak istemiyorum.|I don't want to get out of bed.
pillow|yastık|Bu yastık bana çok sert geliyor.|This pillow feels too hard for me.
blanket|battaniye|Hava soğuyunca bir battaniye aldım.|I got a blanket when it got cold.
sheet|çarşaf|Bu sabah yatağın çarşafını değiştirdim.|I changed the sheet on the bed this morning.
lunch|öğle yemeği|Öğle yemeğini ofise götürüyorum.|I'm taking my lunch to the office.
dinner|akşam yemeği|Akşam yemeği saat yedide hazır olur.|Dinner will be ready at seven.
snack|atıştırmalık|Uzun yol için bir atıştırmalık al.|Take a snack for the long trip.
meal|öğün|Kahvaltı günün ilk öğünüdür.|Breakfast is the first meal of the day.
tired|yorgun|Uzun yolculuktan sonra yorgunduk.|We were tired after the long journey.
sleepy|uykulu|Kahvaltıdan sonra hâlâ uykuluydum.|I was still sleepy after breakfast.
awake|uyanık|Gece yarısında hâlâ uyanıktı.|She was still awake at midnight.
asleep|uykuda|Trende yanımda oturan yolcu uykudaydı.|The passenger next to me on the train was asleep.
prize|ödül|Yarışmanın ödülü bir fotoğraf makinesiydi.|The prize for the competition was a camera.
hobby|hobi|Fotoğrafçılık benim en sevdiğim hobi.|Photography is my favourite hobby.
drawing|çizim|Çizimini buzdolabına astık.|We put her drawing on the fridge.
painting|tablo|Bu tabloyu küçük bir dükkândan aldım.|I bought this painting from a small shop.
turtle|kaplumbağa|Kaplumbağa yavaşça suya doğru ilerledi.|The turtle moved slowly towards the water.
frog|kurbağa|Kurbağa taşın üzerinden suya atladı.|The frog jumped into the water from the stone.
snake|yılan|Çimenlerin arasından bir yılan geçti.|A snake slipped through the grass.
butterfly|kelebek|Bir kelebek çiçeğin üzerine kondu.|A butterfly landed on the flower.
plane|uçak|Uçak bulutların üzerine çıktı.|The plane rose above the clouds.
airport|havaalanı|Havaalanına iki saat erken vardık.|We arrived at the airport two hours early.
flight|uçuş|Uçuş kar nedeniyle gecikti.|The flight was delayed because of snow.
pilot|pilot|Pilot bize iniş saatini söyledi.|The pilot told us when we would land.
without|-sız, olmadan|Anahtarım olmadan dışarı çıktım.|I went out without my key.
with|ile|Çayı sütle içiyorum.|I drink tea with milk.
about|hakkında|Bu kitap deniz hayvanları hakkında.|This book is about sea animals.
against|karşı, dayalı|Bisiklet duvara dayalı duruyordu.|The bicycle was leaning against the wall.
broken|bozuk, kırık|Bozuk saati tamir ettirdik.|We had the broken clock repaired.
missing|kayıp|Kayıp anahtar için her yere baktım.|I looked everywhere for the missing key.
soft|yumuşak|Çocuk yumuşak bir battaniyeye sarıldı.|The child wrapped herself in a soft blanket.
hard|sert, katı|Ekmek ertesi gün sertleşti.|The bread became hard the next day.
towel|havlu|Havuz için bir havlu getir.|Bring a towel for the pool.
soap|sabun|Ellerini sabunla yıka.|Wash your hands with soap.
shampoo|şampuan|Şampuan şişesi boşalmış.|The shampoo bottle is empty.
brush|fırça|Ayakkabılarını temizlemek için bu fırçayı kullan.|Use this brush to clean your shoes.
menu|menü|Menüde sebzeli bir yemek var mı?|Is there a vegetable dish on the menu?
recipe|yemek tarifi|Bu yemek tarifini komşumdan aldım.|I got this recipe from my neighbour.
ingredient|malzeme|Çorbanın ana malzemesi domates.|The main ingredient in the soup is tomato.
sauce|sos|Sosu kısık ateşte karıştır.|Stir the sauce over low heat.
safe|güvenli|Çocukların oynaması için güvenli bir yer.|It's a safe place for children to play.
dangerous|tehlikeli|Burada yüzmek tehlikeli olabilir.|Swimming here can be dangerous.
gentle|nazik, yumuşak|Yavru kediyi tutarken nazik ol.|Be gentle when you hold the kitten.
weak|güçsüz|Hastalıktan sonra hâlâ güçsüz hissediyorum.|I still feel weak after my illness.
museum|müze|Müze pazartesileri kapalı.|The museum is closed on Mondays.
theatre|tiyatro|Tiyatroya gitmeden önce yemek yedik.|We ate before going to the theatre.
concert|konser|Konser açık havada yapıldı.|The concert took place outdoors.
ticket|bilet|Tren biletini telefondan aldım.|I bought the train ticket on my phone.
bee|arı|Arı çiçeğin etrafında uçuyordu.|The bee was flying around the flower.
ant|karınca|Karınca bir ekmek kırıntısını taşıyordu.|The ant was carrying a breadcrumb.
fly|sinek|Bir sinek mutfak penceresine kondu.|A fly landed on the kitchen window.
mosquito|sivrisinek|Gece bir sivrisinek beni ısırdı.|A mosquito bit me during the night.
journey|yolculuk|Dağlara yolculuk üç saat sürdü.|The journey to the mountains took three hours.
trip|gezi|Okul bu hafta müzeye bir gezi düzenliyor.|The school is organising a trip to the museum this week.
route|güzergâh|Bisikletle giderken daha kısa bir güzergâh seçtim.|I chose a shorter route when I went by bike.
direction|yön|Otobüs ters yöne gidiyor.|The bus is going in the opposite direction.
around|etrafında|Gölün etrafında yürüdük.|We walked around the lake.
beyond|ötesinde|Köprünün ötesinde küçük bir köy var.|There's a small village beyond the bridge.
smooth|pürüzsüz|Masanın yüzeyi pürüzsüz.|The table has a smooth surface.
rough|pürüzlü|Ağacın kabuğu pürüzlüydü.|The bark of the tree was rough.
round|yuvarlak|Mutfakta yuvarlak bir masamız var.|We have a round table in the kitchen.
clear|net, anlaşılır|Verdiğin yönergeler çok netti.|Your directions were very clear.
mirror|ayna|Evden çıkmadan önce aynaya baktım.|I looked in the mirror before leaving home.
curtain|perde|Güneş girsin diye perdeleri açtım.|I opened the curtains to let the sun in.
carpet|halı|Halının üstüne kahve döküldü.|Coffee spilled on the carpet.
lamp|lamba|Okumak için lambayı yaktım.|I turned on the lamp to read.
slice|dilim|Tost için iki dilim ekmek kestim.|I cut two slices of bread for toast.
piece|parça|Yere küçük bir cam parçası düştü.|A small piece of glass fell on the floor.
taste|tat|Bu peynirin hafif bir tadı var.|This cheese has a mild taste.
smell|koku|Taze ekmek kokusu sokağa yayıldı.|The smell of fresh bread spread down the street.
strong|güçlü|Bu köpek göründüğünden daha güçlü.|This dog is stronger than it looks.
healthy|sağlıklı|Dengeli yemek, sağlıklı kalmaya yardımcı olur.|Eating balanced meals helps you stay healthy.
audience|seyirci|Seyirci şarkının sonunda alkışladı.|The audience clapped at the end of the song.
stage|sahne|Konuşmacı sahneye çıktı.|The speaker walked onto the stage.
show|gösteri|Çocuklar okulda bir gösteri hazırladı.|The children prepared a show at school.
festival|festival|Şehirde her bahar müzik festivali düzenlenir.|The city holds a music festival every spring.
spider|örümcek|Köşede küçük bir örümcek var.|There's a small spider in the corner.
wing|kanat|Kuşun bir kanadı yaralanmıştı.|One of the bird's wings was injured.
tail|kuyruk|Köpek bizi görünce kuyruğunu salladı.|The dog wagged its tail when it saw us.
feather|kuş tüyü|Yerde gri bir kuş tüyü buldum.|I found a grey feather on the ground.
distance|mesafe|İki köy arasındaki mesafe beş kilometre.|The distance between the two villages is five kilometres.
traffic|trafik|Sabah trafiğinde yarım saat bekledik.|We spent half an hour in the morning traffic.
crossing|yaya geçidi|Çocuklar yaya geçidinde durdu.|The children stopped at the crossing.
stop|durak|Bir sonraki durakta ineceğim.|I'll get off at the next stop.
common|yaygın|Bu çok yaygın bir yazım hatası.|This is a very common spelling mistake.
rare|nadir|Burada bu kuş türü nadir görülür.|This kind of bird is rare here.
local|yerel|Yerel pazardan sebze aldık.|We bought vegetables at the local market.
public|halka açık, kamuya ait|Şehirde halka açık bir yüzme havuzu var.|There's a public swimming pool in the city.
clock|saat|Mutfaktaki saat beş dakika ileri.|The kitchen clock is five minutes fast.
watch|kol saati|Kol saatim su geçirmiyor.|My watch is waterproof.
box|kutu|Eski fotoğrafları bir kutuda saklıyorum.|I keep old photos in a box.
basket|sepet|Kirli çamaşırları sepete koy.|Put the dirty laundry in the basket.
meat|et|Bu yemekte et yok.|There is no meat in this dish.
chicken|tavuk|Tavuğu sebzelerle birlikte pişirdik.|We cooked the chicken with vegetables.
fish|balık|Balığın yanında limon servis ettiler.|They served lemon with the fish.
beef|dana eti|Sandviçte ince dilimlenmiş dana eti vardı.|There was thinly sliced beef in the sandwich.
party|parti|Komşumuzun doğum günü partisine gittik.|We went to our neighbour's birthday party.
wedding|düğün|Düğün denizin kıyısında yapıldı.|The wedding took place by the sea.
birthday|doğum günü|Doğum günüm için arkadaşlarım kek yaptı.|My friends made a cake for my birthday.
fur|kürk (hayvan tüyü)|Kedinin kürkü çok yumuşak.|The cat's fur is very soft.
nest|yuva (kuş)|Kuş ağacın tepesine bir yuva yaptı.|The bird built a nest at the top of the tree.
seat|koltuk|Trende pencere kenarında bir koltuk bulduk.|We found a seat by the window on the train.
wheel|tekerlek|Valizin bir tekerleği koptu.|One wheel came off the suitcase.
tyre|lastik|Bisikletimin arka lastiği indi.|My bike's rear tyre went flat.
brake|fren|Yokuş aşağı inerken freni kontrol et.|Check the brake before riding downhill.
private|özel|Bu özel bir toplantı, dışarıda bekleyelim.|This is a private meeting, so let's wait outside.
usual|her zamanki|Her zamanki yerimizde buluştuk.|We met at our usual spot.
special|özel, sıradan olmayan|Bugün ailemiz için özel bir gün.|Today is a special day for our family.
popular|popüler|Bu kafe öğrenciler arasında popüler.|This cafe is popular with students.
bin|çöp kutusu|Boş paketi çöp kutusuna at.|Put the empty packet in the bin.
bucket|kova|Bahçedeki kovayı suyla doldur.|Fill the bucket in the garden with water.
broom|süpürge|Süpürge kapının arkasında.|The broom is behind the door.
sponge|sünger|Masayı ıslak bir süngerle sildim.|I wiped the table with a wet sponge.
lamb|kuzu eti|Kuzu etini fırında yavaşça pişirdiler.|They slow-cooked the lamb in the oven.
tea|çay|Yemekten sonra çay içtik.|We drank tea after the meal.
coffee|kahve|Yola çıkmadan önce bir kahve içtim.|I had a coffee before leaving.
juice|meyve suyu|Kahvaltıda bir bardak meyve suyu içti.|He drank a glass of juice at breakfast.
engine|motor|Arabanın motoru çalışmadı.|The car engine didn't start.
fuel|yakıt|Yolculuk için yeterli yakıtımız var.|We have enough fuel for the journey.
hotel|otel|Otel denize iki dakika uzaklıkta.|The hotel is two minutes from the sea.
reception|resepsiyon|Otel anahtarını resepsiyondan aldık.|We got the hotel key from reception.
strange|tuhaf|Mutfağın penceresinden tuhaf bir ses geldi.|A strange sound came from the kitchen window.
familiar|tanıdık|Bu melodi kulağıma tanıdık geliyor.|This tune sounds familiar to me.
perfect|kusursuz, mükemmel|Hava piknik için mükemmeldi.|The weather was perfect for a picnic.
silence|sessizlik|Odayı bir an sessizlik kapladı.|Silence filled the room for a moment.
candle|mum|Elektrik kesilince mum yaktık.|We lit a candle when the power went out.
matchstick|kibrit çöpü|Son kibrit çöpü kırıldı.|The last matchstick broke.
rope|ip|Kutuyu kalın bir iple bağladık.|We tied the box with a thick rope.
scissors|makas|Kâğıdı makasla kes.|Cut the paper with scissors.
drink|içecek|Yürüyüşten sonra soğuk bir içecek aldık.|We got a cold drink after the walk.
cafe|kafe|Köşedeki kafede buluşalım.|Let's meet at the cafe on the corner.
restaurant|restoran|Bu restoran pazar günleri kapalı.|This restaurant is closed on Sundays.
market|pazar|Pazara erken gidip sebze aldım.|I went to the market early to buy vegetables.
reservation|rezervasyon|İki kişilik bir rezervasyon yaptık.|We made a reservation for two.
passport|pasaport|Pasaportumu küçük çantama koydum.|I put my passport in my small bag.
luggage|bagaj, valizler|Valizlerimizi havaalanında teslim aldık.|We picked up our luggage at the airport.
camp|kamp|Çocuklar yaz kampına gitti.|The children went to summer camp.
choice|seçim|Hangi filmi izleyeceğimiz senin seçimin.|The choice of film is yours.
habit|alışkanlık|Sabahları yürüyüş yapmak iyi bir alışkanlık.|Going for a walk in the morning is a good habit.
memory|anı|Bu fotoğraf bana güzel bir anıyı hatırlatıyor.|This photo brings back a happy memory.
chance|şans, fırsat|Bilet almak için hâlâ bir şansımız var.|We still have a chance to get tickets.
needle|iğne|İğneye iplik geçiremiyorum.|I can't put the thread through the needle.
thread|iplik|Gömleğin düğmesi için beyaz iplik kullandım.|I used white thread for the shirt button.
button|düğme|Montumun bir düğmesi düştü.|A button fell off my coat.
lock|kilit|Bisikletin kilidi açılmıyor.|The bike lock won't open.
bakery|fırın dükkânı|Fırın dükkânı sabah altıda açılıyor.|The bakery opens at six in the morning.
bill|hesap|Garsondan hesabı istedik.|We asked the waiter for the bill.
tip|bahşiş|Hesabı ödeyip bahşiş bıraktık.|We paid the bill and left a tip.
order|sipariş|Garson siparişimizi aldı.|The waiter took our order.
tent|çadır|Çadırı gölün kenarına kurduk.|We put up the tent by the lake.
shelter|sığınak|Yağmur başlayınca bir sığınağa koştuk.|We ran to a shelter when it started to rain.
fire|ateş|Ateşin etrafında oturup çay içtik.|We sat around the fire drinking tea.
north|kuzey|Köy şehrin kuzeyinde.|The village is north of the city.
occasion|özel durum, vesile|Bu gömleği özel günler için saklıyorum.|I keep this shirt for special occasions.
conversation|sohbet|Trende yanımdaki kişiyle kısa bir sohbet ettim.|I had a short conversation with the person next to me on the train.
information|bilgi|Otobüs saatleriyle ilgili bilgiyi burada bulabilirsin.|You can find information about bus times here.
surprise|sürpriz|Eve geldiğimde beni bir sürpriz bekliyordu.|A surprise was waiting for me when I got home.
handle|tutacak|Tencerenin tutacağı hâlâ sıcak.|The handle of the pot is still hot.
battery|pil|Kumandaya yeni bir pil taktım.|I put a new battery in the remote.
plug|fiş|Temizliğe başlamadan önce fişi çek.|Pull out the plug before you start cleaning.
switch|açma kapama düğmesi|Işığın açma kapama düğmesi kapının yanında.|The light switch is next to the door.
customer|müşteri|Müşteri başka bir beden istedi.|The customer asked for another size.
waiter|garson|Garson bize su getirdi.|The waiter brought us water.
chef|aşçı|Aşçı çorbayı servis etmeden önce tattı.|The chef tasted the soup before serving it.
cook|yemek pişirmek|Pazar günleri birlikte yemek pişiriyoruz.|We cook together on Sundays.
south|güney|Kış için güneye gittiler.|They went south for the winter.
east|doğu|Güneş doğudan doğar.|The sun rises in the east.
west|batı|Havaalanı şehrin batısında.|The airport is west of the city.
inside|içeride|Dışarısı serin, içeride bekleyelim.|It's cool out. Let's wait inside.
difference|fark|İki fotoğraf arasında bir fark görebildin mi?|Could you see a difference between the two photos?
decision|karar|Kararını akşam bize bildirecek.|She'll tell us her decision this evening.
permission|izin|Bahçeye girmeden önce izin istedik.|We asked for permission before entering the garden.
success|başarı|Küçük festival büyük bir başarıydı.|The small festival was a great success.
envelope|zarf|Kartı mavi bir zarfa koydum.|I put the card in a blue envelope.
stamp|pul|Bu mektuba bir pul lazım.|This letter needs a stamp.
letter|mektup|Büyükanneme bir mektup gönderdim.|I sent my grandmother a letter.
parcel|paket|Paket öğleden sonra geldi.|The parcel arrived in the afternoon.
bake|fırında pişirmek|Hafta sonu evde fırında ekmek pişireceğim.|I'll bake bread at home this weekend.
boil|kaynatmak|Çay için su kaynat.|Boil some water for tea.
fry|yağda kızartmak|Soğanı az yağda kızart.|Fry the onion in a little oil.
chop|doğramak|Sebzeleri çorba için küçük küçük doğra.|Chop the vegetables into small pieces for the soup.
outside|dışarıda|Arkadaşlarım dışarıda bekliyor.|My friends are waiting outside.
nearby|yakında (mesafe)|Yakında açık bir eczane var mı?|Is there an open pharmacy nearby?
far|uzak|Kütüphane buradan çok uzak değil.|The library isn't far from here.
left|sol|Dükkân sokağın sol tarafında.|The shop is on the left side of the street.
gift|hediye|Bu hediye kardeşim için.|This gift is for my sister.
toy|oyuncak|Çocuk oyuncağını parkta düşürdü.|The child dropped his toy in the park.
ball|top|Top çitin ötesine yuvarlandı.|The ball rolled beyond the fence.
umbrella|şemsiye|Şemsiyeni yanına al, yağmur yağabilir.|Take your umbrella. It might rain.
mix|karıştırmak|Unu ve şekeri bir kâsede karıştır.|Mix the flour and sugar in a bowl.
pour|dökmek|Sütü yavaşça bardağa dök.|Pour the milk slowly into the glass.
serve|servis etmek|Yemeği sıcakken servis et.|Serve the food while it's hot.
peel|kabuğunu soymak|Çorba için üç patates soy.|Peel three potatoes for the soup.
right|sağ|Işıklardan sağa dön.|Turn right at the lights.
straight|dümdüz|Köprüye kadar dümdüz git.|Go straight until you reach the bridge.
across|karşıya|Karşıya geçmeden önce iki tarafa da bak.|Look both ways before you walk across.
along|boyunca|Nehir boyunca yürüdük.|We walked along the river.
suitcase|bavul|Bavulumu henüz toplamadım.|I haven't packed my suitcase yet.
backpack|sırt çantası|Sırt çantamda su ve atıştırmalık var.|I have water and a snack in my backpack.
wallet|cüzdan|Cüzdanımı montumun cebinde buldum.|I found my wallet in my coat pocket.
coin|madeni para|Arabada bir madeni para buldum.|I found a coin in the car.
stir|karıştırmak (kaşıkla)|Sos dibe yapışmasın diye kaşıkla karıştır.|Stir the sauce so it doesn't stick to the bottom.
sweet|tatlı (sıfat)|Bu elma beklediğimden daha tatlı.|This apple is sweeter than I expected.
sour|ekşi|Yoğurdun tadı biraz ekşi.|The yogurt tastes a little sour.
salty|tuzlu|Bu çorba benim için fazla tuzlu.|This soup is too salty for me.
behind|arkasında|Kedi koltuğun arkasına saklandı.|The cat hid behind the chair.
between|arasında|Eczane banka ile fırının arasında.|The pharmacy is between the bank and the bakery.
above|üstünde (temas etmeden)|Ayna lavabonun üstünde.|The mirror is above the sink.
below|altında (daha aşağıda)|Sıcaklık sıfırın altına düştü.|The temperature fell below zero.
bitter|acı (tat)|Şekersiz kahve bana çok acı geliyor.|Coffee without sugar tastes very bitter to me.
spicy|baharatlı|Baharatlı yemeklere alışık değilim.|I'm not used to spicy food.
ripe|olgun (meyve)|Bu muzlar artık olgun.|These bananas are ripe now.
raw|çiğ|Havucu çiğ yemeyi seviyorum.|I like eating carrots raw.
under|altında|Ayakkabılar yatağın altında.|The shoes are under the bed.
beside|yanında|Çantamı sandalyenin yanına koydum.|I put my bag beside the chair.
through|içinden geçerek|Parkın içinden yürüyüp eve gittik.|We walked through the park on our way home.
towards|doğru|Yağmur başlayınca eve doğru koştuk.|We ran towards home when the rain began.
fresh|taze|Pazardan biraz taze nane aldım.|I bought some fresh mint at the market.
delicious|lezzetli|Bize lezzetli bir sebze yemeği hazırladı.|She made us a delicious vegetable dish.
hungry|aç|Kahvaltı yapmadığım için açım.|I'm hungry because I skipped breakfast.
thirsty|susamış|Koşudan sonra çok susamıştım.|I was very thirsty after my run.
full|tok|Tatlı alamayacağım, çok toğum.|I can't have dessert. I'm too full.`;

export const translationCards: Word[] = entries.split("\n").map(row => {
  const [english, turkish, exampleTurkish, example] = row.split("|");
  return { id: english, english, turkish, exampleTurkish, example, alternatives: [] };
});
