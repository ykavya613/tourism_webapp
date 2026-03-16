# Streamlit Deployment Guide for Tourism Analytics

This guide explains how to deploy the Streamlit version of your project.

## 1. Project Structure
Recommended folder structure:
```
tourism_project/
├── streamlit_app.py      # Main application code
├── requirements.txt      # Dependencies
├── assets/               # Folder for screenshots
│   ├── page1.png
│   ├── page2.png
│   └── ...
└── data/                 # Folder for datasets (CSV/Excel)
    └── tourism_data.csv
```

## 2. Requirements
Create a `requirements.txt` file with:
```
streamlit
pandas
plotly
streamlit-option-menu
```

## 3. How to Run Locally
1. Install Python.
2. Run `pip install -r requirements.txt`.
3. Run `streamlit run streamlit_app.py`.

## 4. Power BI Embedding
To embed your Power BI dashboard:
1. Open your report in Power BI Desktop.
2. Publish to Power BI Service (requires Pro or Student account with permissions).
3. Go to **File > Embed report > Publish to web (public)**.
4. Copy the `iframe` link.
5. In `streamlit_app.py`, use:
   ```python
   st.components.v1.iframe("YOUR_LINK_HERE", height=600)
   ```

## 5. Deployment
The easiest way to deploy is using **Streamlit Community Cloud**:
1. Push your code to a GitHub repository.
2. Log in to [share.streamlit.io](https://share.streamlit.io).
3. Connect your repo and click **Deploy**.

## 6. Professional Theme
The code provided uses a custom CSS injection to match your requested colors:
- **Sky Blue**: Used for buttons and primary accents.
- **Purple/Maroon**: Used for specific chart elements and text highlights.
