# StockLedger Component Walkthrough

Maine aapki request ke mutabiq stock data ko fetch, process aur show karne ke liye `StockLedger` component tayyar kar liya hai.

## Iske Aham Features

### 1. Data Fetching aur Processing
- **Source**: Ye component diye gaye ORDS URL se JSON data fetch karta hai.
- **Filtering**: Ye khud ba khud data ko filter karta hai jahan `TR_TYPE = 'F'` ho.
- **Grouping**:
    - **Mahina-war (Month-wise)**: Transactions ko `DUE_DATE` (Mahina/Saal) ke hisaab se group kiya jata hai.
    - **Party-war (Party-wise)**: Har mahinay walay block ke andar, data ko `PR_NAME` ke hisaab se group kiya jata hai.
- **Sorting**: Parties ko ABC ke hisaab se, aur transactions ko `DOC_NO` aur `INAME` ke hisaab se sort kiya jata hai.

### 2. Purchase aur Sales ki Logic
- **Split View**: Data ko do hisson mein taqseem kiya gaya hai: "Purchase" (Baayein taraf) aur "Sales" (Daayein taraf).
- **Logic**: Data ko `DOC_TYPE` field ke zariye alag kiya gaya hai:
  - `DOC_TYPE = 'P'`: Purchase Transaction
  - `DOC_TYPE = 'S'`: Sales Transaction

### 3. Layout aur Styling
- **Professional Table**: "Purchase | Sales" ka split table layout banaya gaya hai jaisa image me tha.
- **Totals**:
    - **Party Balance**: Isay `Purchase Qty - Sales Qty` kar ke calculate kiya gaya hai aur party block ki last row mein dikhaya gaya hai.
    - **Month Grand Total**: Har mahinay ka kul majmua (Grand Total).
    - **Report Grand Total**: Sab se akhir mein puri report ka Grand Total.
- **Visuals**: Snapshot ki tarah humne alag headers, separation lines, aur color-coded totals use kiye hain takay look professional aye.

## Banayi gayi Files
- `StockLedger.jsx`: Isme sari main logic aur view hai.
- `StockLedger.css`: Isme split-table layout ki styling hai.
- `App.js`: Main entry point.
- `index.js`, `package.json`: React app ki basic setup files.

## Professional Prompt Rewrite

Jaisa ke aapne kaha tha, yahan aapke original prompt ka professional version diya gaya hai (English mein, taakay development ke liye best ho):

> **Subject: StockLedger Grouped Split-View React Component Develop Karein**
>
> Meherbani karke ek `StockLedger.jsx` React component banayein jo `https://oracleapex.com/ords/rest_malisiddiquie/tradingtr/sp/` se data fetch kare.
> 
> **Functional Requirements:**
> 1.  **Data Filtering**: Sirf wo records shamil karein jahan `TR_TYPE` 'F' ho.
> 2.  **Grouping Strategy**:
>     -   **Primary Grouping**: Mahina-war (Month-wise) `DUE_DATE` ki bunyad par.
>     -   **Secondary Grouping**: Party-wise (`PR_NAME`) har mahinay ke andar.
> 3.  **Sorting**: Data ko `DOC_NO` aur `PR_NAME` ke hisaab se ascending order (barhti hui tarteeb) mein arrange karein.
> 4.  **Calculations**:
>     -   Quantity ke liye **running totals** calculate karein.
>     -   Har party/block ke liye **Balance** (Purchase Qty - Sales Qty) nikalain.
>     -   Har mahinay ke liye **Grand Totals** aur aakhir mein aik final Report Total dikhayen.
>
> **UI/UX Requirements:**
> -   **Split Layout**: "Purchase" transactions ko baayein (left) taraf aur "Sales" transactions ko daayein (right) taraf ek sath dikhayen.
> -   **Block Formatting**: Yaqeen banayein ke har Party ka data visually grouped ho, aur `Balance` ko Purchase side ke `Iname` column mein block ke footer par dikhaya jaye.
> -   **Visual Fidelity**: Attached reference image ke layout aur structure (separators, header styles, aur row alignment) se match karein.
