import streamlit as st
import pandas as pd
import plotly.express as px
import plotly.graph_objects as go
from streamlit_option_menu import option_menu

# --- Page Configuration ---
st.set_page_config(
    page_title="Tourism Analytics Platform",
    page_icon="🌍",
    layout="wide",
    initial_sidebar_state="expanded",
)

# --- Custom CSS for Professional Styling ---
st.markdown("""
    <style>
    .main {
        background-color: #f8f9fa;
    }
    .stButton>button {
        background-color: #87CEEB;
        color: white;
        border-radius: 10px;
        border: none;
        padding: 10px 24px;
        font-weight: bold;
    }
    .stButton>button:hover {
        background-color: #00BFFF;
        color: white;
    }
    h1, h2, h3 {
        color: #1a1a1a;
    }
    .metric-card {
        background-color: white;
        padding: 20px;
        border-radius: 15px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.05);
        border-left: 5px solid #87CEEB;
    }
    .maroon-text {
        color: #800000;
    }
    .purple-text {
        color: #800080;
    }
    </style>
    """, unsafe_allow_html=True)

# --- Mock Data Generation ---
def get_data():
    overview_data = pd.DataFrame({
        'Month': ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        'Visitors': [4500, 5200, 6100, 5800, 7200, 8500],
        'Revenue': [1200, 1500, 1800, 1600, 2100, 2800],
        'Forecast': [4800, 5500, 6400, 6100, 7500, 8800]
    })
    
    economic_data = pd.DataFrame({
        'Sector': ['Accommodation', 'Transport', 'Food & Beverage', 'Entertainment'],
        'Value': [45, 25, 20, 10]
    })
    
    sustainability_data = pd.DataFrame({
        'Year': [2020, 2021, 2022, 2023, 2024],
        'Carbon Footprint': [120, 110, 95, 80, 65],
        'Waste Reduction': [80, 75, 60, 50, 40]
    })

    location_data = pd.DataFrame({
        'City': ['Paris', 'London', 'New York', 'Tokyo', 'Dubai'],
        'Revenue': [450, 380, 520, 310, 490],
        'Satisfaction': [8.2, 7.9, 8.5, 9.1, 8.8],
        'Risk': [2.1, 2.5, 3.1, 1.8, 2.4]
    })

    visa_data = pd.DataFrame({
        'Country': ['USA', 'UK', 'Germany', 'France', 'India'],
        'Tourist': [45, 38, 52, 31, 49],
        'Student': [12, 15, 10, 8, 22],
        'Business': [25, 22, 28, 19, 15],
        'Friction': [0.32, 0.45, 0.28, 0.35, 0.52],
        'Volatility': [0.12, 0.18, 0.15, 0.11, 0.25]
    })

    return overview_data, economic_data, sustainability_data, location_data, visa_data

overview_df, economic_df, sustainability_df, location_df, visa_df = get_data()

# --- Authentication Logic ---
if 'authenticated' not in st.session_state:
    st.session_state.authenticated = False

def login():
    st.session_state.authenticated = True

def logout():
    st.session_state.authenticated = False

# --- Navigation ---
if not st.session_state.authenticated:
    # Landing & Login Page
    col1, col2 = st.columns([2, 1])
    
    with col1:
        st.title("🌍 Interactive Tourism & Travel Analytics")
        st.subheader("Global Tourism Data Intelligence Platform 🚀")
        st.write("""
        A professional-grade analytics platform transforming complex tourism datasets into actionable insights. 
        Designed for Governments, Policy Makers, and Travel Industry Stakeholders. 📊
        """)
        st.image("https://picsum.photos/seed/tourism-pro/800/400")
        
    with col2:
        st.markdown("### Sign In")
        email = st.text_input("Email")
        password = st.text_input("Password", type="password")
        if st.button("Login"):
            if email and password: # Simple validation for demo
                login()
                st.rerun()
            else:
                st.error("Please enter credentials")
else:
    # Main Application
    with st.sidebar:
        st.title("TourismAnalytics")
        selected = option_menu(
            menu_title=None,
            options=["Home", "About", "Features", "Dashboard", "Insights"],
            icons=["house", "info-circle", "star", "grid", "graph-up"],
            menu_icon="cast",
            default_index=0,
            styles={
                "container": {"padding": "0!important", "background-color": "#fafafa"},
                "icon": {"color": "#87CEEB", "font-size": "20px"}, 
                "nav-link": {"font-size": "16px", "text-align": "left", "margin":"0px", "--hover-color": "#eee"},
                "nav-link-selected": {"background-color": "#87CEEB"},
            }
        )
        st.divider()
        if st.button("Logout"):
            logout()
            st.rerun()

    if selected == "Home":
        st.header("🌍 Global Tourism Intelligence")
        col1, col2, col3, col4 = st.columns(4)
        col1.metric("Total Arrivals ✈️", "21B", "+12%")
        col2.metric("Tourism Receipts 💰", "$131.37T", "+8%")
        col3.metric("Sustainability Index 🌱", "21.52", "+15%")
        col4.metric("Risk Score 🛡️", "2.95", "-2%")
        
        st.markdown("---")
        st.subheader("Professional Analytics for Global Stakeholders")
        st.write("This platform provides a comprehensive look at the tourism industry's economic impact, sustainability, and traveler behavior.")
        
        col_a, col_b, col_c = st.columns(3)
        with col_a:
            st.markdown("#### For Governments 🏛️")
            st.write("Track tax revenue and employment contributions.")
        with col_b:
            st.markdown("#### For Policy Makers 📜")
            st.write("Analyze visa flows and sustainability metrics.")
        with col_c:
            st.markdown("#### For Tourists 🎒")
            st.write("Discover trending destinations and satisfaction scores.")
            
        st.image("https://picsum.photos/seed/home-pro/1200/400")

    elif selected == "About":
        st.header("About the Platform")
        st.write("""
        This platform addresses the growing need for sophisticated analytics in the tourism sector, 
        providing a unified view of global travel dynamics. 🌍
        """)
        st.markdown("#### Our Mission 🎯")
        st.info("To empower tourism stakeholders with data-driven insights for sustainable growth and economic resilience.")
        
        st.markdown("#### Key Measures Analyzed 📊")
        st.write("- **Economic:** Tourism Receipts, GDP Growth, Inflation, Unemployment.")
        st.write("- **Environmental:** CO2 Emissions, Eco Efficiency, Sustainability Index.")
        st.write("- **Social:** Control of Corruption, Government Effectiveness, Internet Access.")

    elif selected == "Features":
        st.header("Platform Features")
        col1, col2 = st.columns(2)
        with col1:
            st.markdown("### 📊 Dynamic Dashboards")
            st.write("Interactive charts that respond to filters and real-time data sync.")
            st.markdown("### 💰 Economic Impact")
            st.write("Track spending across different sectors and analyze GDP contributions.")
        with col2:
            st.markdown("### 🌱 Sustainability Metrics")
            st.write("Monitor environmental footprints and waste management ratings.")
            st.markdown("### 🤖 AI Assistant")
            st.write("Built-in Senior Data Expert for complex data explanation and insights.")

    elif selected == "Dashboard":
        st.header("Analytics Dashboard")
        
        # KPI Row
        k1, k2, k3, k4, k5, k6 = st.columns(6)
        k1.metric("Avg Spending 💰", "$2.77K")
        k2.metric("Eco Efficiency ⚡", "0.34")
        k3.metric("Avg Stay Days 📅", "8.65")
        k4.metric("Visa Friction 🛂", "0.32")
        k5.metric("Avg CO2 ☁️", "37.59M")
        k6.metric("Satisfaction ⭐", "7.45")

        tab1, tab2, tab3, tab4, tab5, tab6 = st.tabs(["Overview", "Economic Impact", "Sustainability", "Behavior", "Location Analysis", "Predictive Insights"])
        
        with tab1:
            st.subheader("Tourism Overview")
            fig = go.Figure()
            fig.add_trace(go.Scatter(x=overview_df['Month'], y=overview_df['Visitors'], fill='tozeroy', name='Arrivals', line_color='#87CEEB'))
            fig.update_layout(title='Monthly Visitor Trends (Arrivals vs Departures)', xaxis_title='Month', yaxis_title='Visitors')
            st.plotly_chart(fig, use_container_width=True)
            st.write("Insight: Seasonal peak in arrivals correlates with high satisfaction scores.")
            
        with tab2:
            st.subheader("Economic Impact")
            fig = px.bar(economic_df, x='Sector', y='Value', title='Revenue Distribution (GDP Contribution)', color_discrete_sequence=['#800080'])
            st.plotly_chart(fig, use_container_width=True)
            st.write("Insight: Accommodation remains the primary revenue driver at 45%.")
            
        with tab3:
            st.subheader("Sustainability Tracking")
            fig = px.line(sustainability_df, x='Year', y=['Carbon Footprint', 'Waste Reduction'], title='Environmental Trends (Sustainability Index)')
            st.plotly_chart(fig, use_container_width=True)
            st.write("Insight: Carbon footprints are trending downwards due to green initiatives.")
            
        with tab4:
            st.subheader("Traveler Behavior")
            col_b1, col_b2 = st.columns(2)
            with col_b1:
                fig = px.bar(visa_df, x='Country', y=['Tourist', 'Student', 'Business'], title='Visa Type Composition', barmode='stack', color_discrete_sequence=['#87CEEB', '#800080', '#800000'])
                st.plotly_chart(fig, use_container_width=True)
            with col_b2:
                fig = px.line(visa_df, x='Country', y=['Friction', 'Volatility'], title='Visa Friction vs Volatility', color_discrete_sequence=['#800000', '#F27D26'])
                st.plotly_chart(fig, use_container_width=True)
            
        with tab5:
            st.subheader("Location Analysis")
            col_l1, col_l2 = st.columns(2)
            with col_l1:
                fig = px.bar(location_df, x='City', y='Revenue', title='City-Level Revenue ($M)', color_discrete_sequence=['#800080'])
                st.plotly_chart(fig, use_container_width=True)
            with col_l2:
                fig = px.area(location_df, x='City', y=['Satisfaction', 'Risk'], title='Satisfaction vs Risk Matrix', color_discrete_sequence=['#87CEEB', '#800000'])
                st.plotly_chart(fig, use_container_width=True)

        with tab6:
            st.subheader("Predictive Insights")
            fig = go.Figure()
            fig.add_trace(go.Scatter(x=overview_df['Month'], y=overview_df['Visitors'], name='Actual Arrivals', line=dict(color='#87CEEB', width=4)))
            fig.add_trace(go.Scatter(x=overview_df['Month'], y=overview_df['Forecast'], name='Forecasted Growth', line=dict(color='#800080', width=4, dash='dash')))
            fig.update_layout(title='Tourism Growth Forecast (2024-2025)', xaxis_title='Month', yaxis_title='Visitors')
            st.plotly_chart(fig, use_container_width=True)
            
            c1, c2 = st.columns(2)
            c1.info("### Projected Recovery Index: 1.12x")
            c2.success("### Green Earning Power Forecast: +18%")
            
        st.markdown("---")
        st.subheader("Power BI Embedded View 📊")
        st.components.v1.iframe("https://app.powerbi.com/reportEmbed?reportId=0fadf4e1-be33-4de9-be9a-2451485d8a5c&autoAuth=true&ctid=8b044e35-2c51-41ba-93f3-d1a107ca7c50", height=600)

    elif selected == "Insights":
        st.header("Strategic Insights 💡")
        st.success("Market Resilience: Tourism Recovery Index shows 95% recovery to 2019 levels.")
        st.warning("Sustainability Gap: Green Earning Power is increasing but requires more policy support.")
        st.error("Risk Alert: Tourism Risk Score is elevated in regions with high inflation.")

    # --- Simple Chatbot Assistant ---
    st.sidebar.divider()
    st.sidebar.subheader("AI Assistant 🤖")
    user_input = st.sidebar.text_input("Ask me about the data:")
    if user_input:
        st.sidebar.write(f"Assistant: As a Senior Tourism Data Expert, I can tell you that {user_input} is analyzed using measures like Tourism Growth % and Sustainability Index.")
