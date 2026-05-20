export default function App() {
  return (
    <div className="min-h-screen bg-[#0B1120] text-white overflow-hidden">
      
      {/* 背景光效 */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-cyan-500/20 blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/20 blur-[120px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-10">

        {/* 顶部导航 */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-3xl font-black tracking-tight">
              NeuroDoc AI
            </h1>
            <p className="text-gray-400 mt-1">
              Next Generation AI Document Platform
            </p >
          </div>

          <button className="bg-white text-black px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition-all">
            AI Dashboard
          </button>
        </div>

        {/* 数据卡片 */}
        <div className="grid md:grid-cols-3 gap-5 mb-10">

          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl shadow-2xl">
            <div className="text-gray-400 text-sm mb-2">
              AI Documents
            </div>

            <div className="text-4xl font-black">
              1.2K
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl shadow-2xl">
            <div className="text-gray-400 text-sm mb-2">
              Daily Analysis
            </div>

            <div className="text-4xl font-black">
              8.5K
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl shadow-2xl">
            <div className="text-gray-400 text-sm mb-2">
              Workflow Speed
            </div>

            <div className="text-4xl font-black">
              92%
            </div>
          </div>
        </div>

        {/* 主布局 */}
        <div className="grid lg:grid-cols-[1.3fr_0.7fr] gap-8 items-start">

          {/* 左边区域 */}
          <div className="space-y-8">

            {/* 上传区域 */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl shadow-2xl">

              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-3xl font-black">
                    AI Document Analysis
                  </h2>

                  <p className="text-gray-400 mt-2">
                    Upload files and generate intelligent insights
                  </p >
                </div>

                <div className="text-5xl">
                  🤖
                </div>
              </div>

              {/* 上传框 */}
              <div className="border-2 border-dashed border-white/20 rounded-3xl p-10 text-center bg-white/5 hover:bg-white/10 transition-all">

                <div className="text-6xl mb-4">
                  📄
                </div>

                <h3 className="text-2xl font-bold mb-2">
                  Upload Your Documents
                </h3>

                <p className="text-gray-400">
                  PDF / DOCX / TXT supported
                </p >

                <button className="mt-6 bg-cyan-500 hover:bg-cyan-400 transition-all px-8 py-4 rounded-2xl font-bold text-lg">
                  Choose Files
                </button>
              </div>

              {/* 文件列表 */}
              <div className="grid md:grid-cols-2 gap-5 mt-8">

                <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-bold">
                        项目需求文档.pdf
                      </div>

                      <div className="text-gray-400 text-sm mt-1">
                        2.4 MB
                      </div>
                    </div>

                    <div className="text-green-400">
                      已完成
                    </div>
                  </div>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-bold">
                        AI会议记录.docx
                      </div>

                      <div className="text-gray-400 text-sm mt-1">
                        1.1 MB
                      </div>
                    </div>

                    <div className="text-cyan-400">
                      分析中
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Agent Workflow */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl shadow-2xl">

              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-4xl font-black">
                    Agent Workflow
                  </h2>

                  <p className="text-gray-400 mt-2">
                    Multi-Agent Collaborative Workflow
                  </p >
                </div>

                <div className="text-5xl">
                  🤖
                </div>
              </div>

              {/* Agent 卡片 */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

                <div className="bg-white/5 border border-white/10 rounded-3xl p-5 min-h-[150px] flex flex-col justify-center items-center text-center hover:scale-105 transition-all">

                  <div className="text-4xl mb-3">
                    🧠
                  </div>

                  <div className="text-2xl font-black">
                    Planner
                  </div>

                  <div className="text-gray-400 mt-2 text-sm">
                    任务拆解
                  </div>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-3xl p-5 min-h-[150px] flex flex-col justify-center items-center text-center hover:scale-105 transition-all">

                  <div className="text-4xl mb-3">
                    📖
                  </div>

                  <div className="text-2xl font-black">
                    Reader
                  </div>

                  <div className="text-gray-400 mt-2 text-sm">
                    文档解析
                  </div>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-3xl p-5 min-h-[150px] flex flex-col justify-center items-center text-center hover:scale-105 transition-all">

                  <div className="text-4xl mb-3">
                    📊
                  </div>

                  <div className="text-2xl font-black">
                    Analyzer
                  </div>

                  <div className="text-gray-400 mt-2 text-sm">
                    内容分析
                  </div>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-3xl p-5 min-h-[150px] flex flex-col justify-center items-center text-center hover:scale-105 transition-all">

                  <div className="text-4xl mb-3">
                    ✨
                  </div>

                  <div className="text-2xl font-black">
                    Summary
                  </div>

                  <div className="text-gray-400 mt-2 text-sm">
                    结果生成
                  </div>
                </div>

              </div>
            </div>

          </div>

          {/* 右边侧栏 */}
          <div className="space-y-6">

            {/* AI 建议 */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl shadow-2xl">

              <div className="flex items-center gap-3 mb-4">
                <div className="text-2xl">
                  🧠
                </div>

                <h3 className="text-2xl font-bold">
                  AI 建议
                </h3>
              </div>

              <p className="text-gray-400 leading-8">
                建议增加多阶段 Prompt 优化，
                并接入向量数据库实现长期记忆。
              </p >

              <button className="w-full mt-6 bg-white text-black py-4 rounded-2xl font-bold hover:scale-105 transition-all">
                Generate AI Insights
              </button>
            </div>

            {/* 推理结果 */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl shadow-2xl">

              <h3 className="text-2xl font-bold mb-5">
                Reasoning Engine
              </h3>

              <div className="space-y-4">

                <div className="bg-black/30 rounded-2xl p-4 border border-white/10">
                  <div className="text-cyan-400 font-semibold mb-2">
                    Step 1
                  </div>

                  <div className="text-gray-300">
                    解析文档结构与上下文
                  </div>
                </div>

                <div className="bg-black/30 rounded-2xl p-4 border border-white/10">
                  <div className="text-cyan-400 font-semibold mb-2">
                    Step 2
                  </div>

                  <div className="text-gray-300">
                    提取关键信息与实体
                  </div>
                </div>

                <div className="bg-black/30 rounded-2xl p-4 border border-white/10">
                  <div className="text-cyan-400 font-semibold mb-2">
                    Step 3
                  </div>

                  <div className="text-gray-300">
                    AI 自动生成分析报告
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  )
}