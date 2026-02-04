# Shopping List App - Project Structure & Guide

Yeh file poori application ki tafseel (detail) hai. Agar aap koi cheez add ya delete karna chahte hain, to aap yaha dekh kar samajh sakte hain ke code kahan maujood hai.

## 📂 Project Files (Folder: `shopping_list`)

### 1. `index.html` (Main Screen)
Yeh app ka dhancha (structure) hai.
- **Header**: Jahan "My List" aur category filters (Produce, Dairy etc) hain.
- **List Container**: `<div id="list-container">` - Yahan items show hotay hain. Is par content zyada honay par **horizontal scroll** (dayen-bayen) bhi chalta hai.
- **Add Modal**: `<div id="item-modal">` - Woh form jo (+) dabane par khulta hai.

### 2. `style.css` (Design & Colors)
Is file mein tamam rang (colors) aur designs hain.
- **Warm Colors**: `detail.html` ke liye humne alag variables use kiye hain.
- **Category Colors**: Har category (jaise `[data-cat="produce"]`) ka apna rang yahan set hai.

### 3. `app.js` (Dimagh / Logic)
Yeh sabse ehem file hai. Saara kaam yahan ho raha hai.

#### **Kaam Kaise Ruka Hai (Functions):**

1.  **Data Save Karna (`saveData`)**
    - Yeh function `localStorage` use karta hai taake refresh karne par data ghaib na ho.

2.  **Item Add/Update Karna (`handleFormSubmit`)**
    - Line ~120 par hai.
    - Jab aap form mein "Save" dabate hain, yeh check karta hai ke naya item hai ya purana edit ho raha hai.
    - **Modification**: Agar aap naye fields add karna chahte hain (jaise Price), to yahan change karna hoga.

3.  **Item Delete Karna (`handleDelete`)**
    - Line ~157 par hai.
    - Yeh item ko list se hata kar dubara `saveData()` call karta hai.

4.  **List Dikhana (`renderList`)**
    - Line ~165 par hai.
    - Yeh poori list ko loop karta hai aur HTML banata hai.
    - Agar aap item ka style badalna chahte hain jo list mein dikhta hai, to yahan `card.innerHTML` mein change karen.

5.  **Detail Page Par Jana**
    - Line ~247 par humne `onclick` lagaya hai jo `detail.html` par le jata hai.

### 4. `detail.html` (Nayi Item Detail Screen)
Yeh woh khoobsurat screen hai jo humne baad mein banayi.
- Ismein `app.js` ki tarah complex logic nahi hai.
- Yeh sirf URL se `?id=123` parhta hai aur data dikhata hai.

---

## 🛠️ Aap Kahan Comment/Change Karen?

### Agar aapko **Naya Feature** add karna hai (Example: Price):
1.  **index.html**: Modal form mein `<input id="item-price">` add karen.
2.  **app.js**: `handleFormSubmit` function mein value read karen aur object mein save karen.
3.  **app.js**: `renderList` function mein `${item.price}` ko HTML mein jagah den.

### Agar aapko **Design** change karna hai:
- Sirf `style.css` mein jayen. Wahan classes bane hue hain.

### Agar aapko **Delete Logic** badalni hai:
- `app.js` mein `handleDelete` function ko modify karen.

---
**Aap is file mein neechay apne comments likh kar mujhe bata sakte hain ke kya change karna hai:**

1.  [Yahan likhen...]
2.  [Yahan likhen...]
