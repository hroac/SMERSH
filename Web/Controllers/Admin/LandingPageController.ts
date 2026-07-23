import { Controller, Param, Body, Get, Post, Put, Delete, Header } from '@nestjs/common';
import { WebAdminSession } from '../../../Services/WebAdmin';
import { Logger, dummyLogger } from "ts-log";
import { FileLogger } from '../../../SMERSH/Utilities'
import { Config, ClientBuilder, SmershController } from '../../Framework';
import { CommandBus } from '@nestjs/cqrs';
import { ReceiveChatLinesCommand } from '../../../Commands/Round'
import { Guid } from "guid-typescript";

@Controller()
export class LandingPageController extends SmershController {

    @Get('/')
    @Header('Content-Type', 'text/html')
    public GreetVisitor() {
        return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SMERSH Command Center</title>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&display=swap');

        body {
            background-color: #1a1a1a;
            color: #d3d3d3;
            font-family: 'Share Tech Mono', monospace;
            margin: 0;
            padding: 0;
            background-image:
                linear-gradient(rgba(26, 26, 26, 0.9), rgba(26, 26, 26, 0.9)),
                url('https://www.transparenttextures.com/patterns/stardust.png');
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            overflow: hidden;
        }

        .container {
            width: 80%;
            max-width: 900px;
            background: #242424;
            border: 2px solid #8b0000;
            box-shadow: 0 0 20px rgba(139, 0, 0, 0.5), inset 0 0 20px rgba(0, 0, 0, 0.8);
            padding: 40px;
            position: relative;
        }

        .container::before {
            content: '';
            position: absolute;
            top: 5px; left: 5px; right: 5px; bottom: 5px;
            border: 1px dashed #555;
            pointer-events: none;
        }

        h1 {
            text-align: center;
            color: #8b0000;
            text-transform: uppercase;
            letter-spacing: 5px;
            font-size: 3em;
            margin-top: 0;
            text-shadow: 2px 2px 4px #000;
            border-bottom: 2px solid #555;
            padding-bottom: 20px;
            margin-bottom: 40px;
        }

        .grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 20px;
        }

        .nav-button {
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
            background: linear-gradient(145deg, #2a2a2a, #1f1f1f);
            border: 1px solid #444;
            color: #ccc;
            text-decoration: none;
            text-transform: uppercase;
            font-weight: bold;
            font-size: 1.2em;
            letter-spacing: 2px;
            transition: all 0.3s ease;
            box-shadow: 5px 5px 10px #151515, -5px -5px 10px #333;
            position: relative;
            overflow: hidden;
        }

        .nav-button:hover {
            color: #fff;
            border-color: #8b0000;
            background: #2d1313;
            box-shadow: 0 0 15px rgba(139, 0, 0, 0.6);
            transform: translateY(-2px);
        }

        .nav-button::after {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(139, 0, 0, 0.2), transparent);
            transition: left 0.5s ease;
        }

        .nav-button:hover::after {
            left: 100%;
        }

        .status-bar {
            margin-top: 40px;
            border-top: 2px solid #555;
            padding-top: 20px;
            display: flex;
            justify-content: space-between;
            font-size: 0.9em;
            color: #888;
        }

        .status-indicator {
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .status-dot {
            width: 10px;
            height: 10px;
            background-color: #8b0000;
            border-radius: 50%;
            box-shadow: 0 0 10px #8b0000;
            animation: pulse 2s infinite;
        }

        @keyframes pulse {
            0% { box-shadow: 0 0 0 0 rgba(139, 0, 0, 0.7); }
            70% { box-shadow: 0 0 0 10px rgba(139, 0, 0, 0); }
            100% { box-shadow: 0 0 0 0 rgba(139, 0, 0, 0); }
        }

        .scanline {
            width: 100%;
            height: 100px;
            z-index: 10;
            position: absolute;
            pointer-events: none;
            background: linear-gradient(0deg, rgba(0,0,0,0) 0%, rgba(255,255,255,0.1) 50%, rgba(0,0,0,0) 100%);
            opacity: 0.1;
            animation: scanline 8s linear infinite;
        }

        @keyframes scanline {
            0% { top: -100px; }
            100% { top: 100%; }
        }
    </style>
</head>
<body>
    <div class="scanline"></div>
    <div class="container">
        <h1>SMERSH Command</h1>

        <div class="grid">
            <a href="/admin/players" class="nav-button">Personnel</a>
            <a href="/current/status" class="nav-button">Intel Status</a>
            <a href="/current/chat" class="nav-button">Comms Intercept</a>
            <a href="/rebuild/players" class="nav-button">Rebuild Records</a>
        </div>

        <div class="status-bar">
            <span>STALINGRAD SECTOR 4</span>
            <div class="status-indicator">
                SYSTEM ONLINE
                <div class="status-dot"></div>
            </div>
        </div>
    </div>
</body>
</html>`;
    }
}