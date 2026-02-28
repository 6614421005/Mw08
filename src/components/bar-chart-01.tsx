"use client";
import React, { useEffect, useState } from "react";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ChartData,
    ChartOptions
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

interface SongData {
    Song: string;
    Streaming: number;
    Youtube: number;
    Tiktok: number;
}

export const options: ChartOptions<"bar"> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            position: "top" as const,
            labels: {
                color: "#cbd5e1", // สีเทาอ่อนให้สบายตา
                usePointStyle: true,
                pointStyle: 'circle',
                padding: 20,
                font: { size: 13 }
            },
        },
        title: {
            display: true,
            text: "Top 5 Songs : Streaming Comparison",
            color: "#f8fafc", // สีขาวสว่างให้ชื่อกราฟเด่นชัด
            font: { size: 18, weight: 'bold' },
            padding: { top: 10, bottom: 30 }
        },
        tooltip: {
            backgroundColor: 'rgba(2, 6, 23, 0.9)', 
            titleColor: '#f8fafc',
            bodyColor: '#cbd5e1',
            padding: 12,
            usePointStyle: true,
            callbacks: {
                label: function (context) {
                    let label = context.dataset.label || '';
                    if (label) label += ': ';
                    if (context.parsed.y !== null) {
                        label += new Intl.NumberFormat('en-US', { notation: "compact", compactDisplay: "short" }).format(context.parsed.y);
                    }
                    return label;
                }
            }
        }
    },
    scales: {
        x: {
            ticks: { color: "#94a3b8", font: { size: 12 } },
            grid: { display: false },
            border: { display: false }
        },
        y: {
            beginAtZero: true,
            ticks: {
                color: "#94a3b8",
                font: { size: 12 },
                callback: function (value) {
                    return new Intl.NumberFormat('en-US', { notation: "compact", compactDisplay: "short" }).format(Number(value));
                }
            },
            grid: {
                color: "rgba(255, 255, 255, 0.05)", // เส้นตารางบางๆ
            },
            border: { display: false },
        },
    },
};

async function getData(): Promise<SongData[]> {
    const res = await fetch("http://localhost:3000/api/graph01/");
    if (!res.ok) throw new Error("Failed to get data");
    return res.json();
}

export function BarChart01() {
    const [data, setData] = useState<ChartData<"bar", number[], string>>({
        labels: [],
        datasets: [],
    });

    useEffect(() => {
        async function fetchData() {
            try {
                const jsonData: SongData[] = await getData();
                setData({
                    labels: jsonData.map(item => item.Song),
                    datasets: [
                        {
                            label: "Spotify Streams",
                            data: jsonData.map(item => Number(item.Spotify) || 0),
                            backgroundColor: "rgba(29, 185, 84, 0.9)",
                            hoverBackgroundColor: "rgba(29, 185, 84, 1)",
                            borderRadius: 6,
                            borderSkipped: false,
                        },
                        {
                            label: "YouTube Views",
                            data: jsonData.map(item => Number(item.Youtube) || 0),
                            backgroundColor: "rgba(255, 0, 0, 0.9)",
                            hoverBackgroundColor: "rgba(255, 0, 0, 1)",
                            borderRadius: 6,
                            borderSkipped: false,
                        },
                        {
                            label: "TikTok Views",
                            data: jsonData.map(item => Number(item.Tiktok) || 0),
                            backgroundColor: "rgba(37, 244, 238, 0.9)", 
                            hoverBackgroundColor: "rgba(37, 244, 238, 1)",
                            borderRadius: 6,
                            borderSkipped: false,
                        },
                    ],
                });
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        }
        fetchData();
    }, []);

    return (
        // 👇 ความลับของความสวยอยู่ตรง div นี้ครับ มันคือการทำ Card ให้กราฟ
        <div style={{ 
            width: '100%', 
            maxWidth: '1200px', // กำหนดไม่ให้กราฟบานกว้างเกินไปเวลาจอยาว
            margin: '0 auto',   // จัดให้อยู่กึ่งกลางหน้าจอ
            padding: '24px 32px', 
            backgroundColor: '#1e293b', // สีกล่องกราฟ (สว่างกว่าพื้นหลังเว็บนิดนึง)
            borderRadius: '16px',       // ขอบกล่องมนๆ
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.3)' // ใส่เงาให้กล่องดูลอยขึ้นมา
        }}>
            <div style={{ height: '500px' }}>
                <Bar data={data} options={options} />
            </div>
        </div>
    );
}