// Thay thế toàn bộ nội dung file server.js bằng code này

const express=require('express');
const Parser=require('rss-parser');
const cors=require('cors');
const app=express();

// BẬT CORS cho phép Front-End truy cập
app.use(cors());
app.use(express.json());

const parser = new Parser();

// 🚀 CÁC NGUỒN RSS CỦA VNEXPRESS
const RSS_URLS = {
    'general': 'https://vnexpress.net/rss/tin-moi-nhat.rss',
    'business': 'https://vnexpress.net/rss/kinh-doanh.rss',
    'sport': 'https://vnexpress.net/rss/the-thao.rss',
    'technology': 'https://vnexpress.net/rss/khoa-hoc.rss',
    'entertainment': 'https://vnexpress.net/rss/giai-tri.rss',
    'world': 'https://vnexpress.net/rss/the-gioi.rss',
    'travel': 'https://vnexpress.net/rss/du-lich.rss',
    'health': 'https://vnexpress.net/rss/suc-khoe.rss',
    'life': 'https://vnexpress.net/rss/doi-song.rss',
    'education': 'https://vnexpress.net/rss/giao-duc.rss'
};

// HÀM TÌM ẢNH TRONG HTML (Mô phỏng Image Parser)
function extractImageUrl(content) {
    const imgMatch = content.match(/<img[^>]+src="([^">]+)"/i);
    return imgMatch ? imgMatch[1] : null;
}

// 🚀 API LẤY TIN TỨC THEO CATEGORY
app.get('/rss', async(req,res)=>{
    const category = req.query.category || 'general';
    const url = RSS_URLS[category] || RSS_URLS['general'];
    
    try {
        const feed = await parser.parseURL(url);
        
        // Lấy 20 tin và xử lý dữ liệu
        const items = feed.items.slice(0, 20).map(i=>({
            title: i.title,
            link: i.link,
            desc: i.contentSnippet ? i.contentSnippet.substring(0, 150) + '...' : 'Không có mô tả.',
            pubDate: i.pubDate,
            // Sử dụng trường 'content' để tìm ảnh
            image: i.content ? extractImageUrl(i.content) : null 
        }));
        
        res.json({ success: true, items });
    } catch (e) {
        console.error("Lỗi khi fetch RSS:", e);
        res.status(500).json({ success: false, error: 'Lỗi khi tải dữ liệu RSS.' });
    }
});

// 🚀 API TÓM TẮT AI (Mô phỏng - Basic AI Endpoint)
app.post('/ai-summary', async(req, res) => {
    const { url } = req.body;
    
    // Logic AI GIẢ ĐỊNH:
    if (!url) {
        return res.status(400).json({ error: "Thiếu URL để tóm tắt." });
    }

    // Thời gian chờ mô phỏng AI xử lý
    await new Promise(resolve => setTimeout(resolve, 1500)); 

    const fakeSummary = "Bài báo này tóm tắt về 'tác động của công nghệ AI đối với thị trường lao động toàn cầu' và nhấn mạnh rằng 'việc học các kỹ năng mới là chìa khóa để thích nghi với kỷ nguyên số'. Tác giả khuyến nghị nên đầu tư vào các khóa học lập trình và phân tích dữ liệu.";
    
    res.json({ summary: fakeSummary });
});


// 🚀 TỐI ƯU HÓA CHO DEPLOY: Sử dụng biến môi trường cho cổng
const PORT = process.env.PORT || 3000; 

app.listen(PORT,()=>console.log(`Server is running on port ${PORT}`));