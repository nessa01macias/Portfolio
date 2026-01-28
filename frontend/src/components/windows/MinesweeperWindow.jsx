import { useState, useEffect, useRef } from 'react'
import './WindowContent.css'
import WindowBackground from './WindowBackground'

const MinesweeperWindow = () => {
  const containerRef = useRef(null)
  const [gridSize, setGridSize] = useState({ rows: 9, cols: 9 })
  const [mineCount, setMineCount] = useState(10)
  const [grid, setGrid] = useState([])
  const [gameOver, setGameOver] = useState(false)
  const [gameWon, setGameWon] = useState(false)
  const [minesLeft, setMinesLeft] = useState(mineCount)
  const [timer, setTimer] = useState(0)
  const [gameStarted, setGameStarted] = useState(false)

  // Calculate grid size based on window size
  useEffect(() => {
    const updateGridSize = () => {
      if (containerRef.current) {
        const width = containerRef.current.clientWidth
        const height = containerRef.current.clientHeight
        
        // Calculate how many cells can fit (assuming 30px per cell + borders)
        const cellSize = 30
        const cols = Math.max(8, Math.min(20, Math.floor((width - 40) / cellSize)))
        const rows = Math.max(8, Math.min(20, Math.floor((height - 120) / cellSize)))
        
        // Mine density: ~12% of cells
        const totalCells = rows * cols
        const mines = Math.max(8, Math.floor(totalCells * 0.12))
        
        setGridSize({ rows, cols })
        setMineCount(mines)
      }
    }

    updateGridSize()
    
    const resizeObserver = new ResizeObserver(updateGridSize)
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current)
    }
    
    return () => resizeObserver.disconnect()
  }, [])

  useEffect(() => {
    if (gridSize.rows > 0 && gridSize.cols > 0) {
      initGame()
    }
  }, [gridSize, mineCount])

  useEffect(() => {
    if (gameStarted && !gameOver && !gameWon) {
      const interval = setInterval(() => {
        setTimer(t => Math.min(t + 1, 999))
      }, 1000)
      return () => clearInterval(interval)
    }
  }, [gameStarted, gameOver, gameWon])

  const initGame = () => {
    const { rows, cols } = gridSize
    if (rows === 0 || cols === 0) return

    const newGrid = []
    for (let r = 0; r < rows; r++) {
      const row = []
      for (let c = 0; c < cols; c++) {
        row.push({
          isMine: false,
          isRevealed: false,
          isFlagged: false,
          neighborMines: 0
        })
      }
      newGrid.push(row)
    }

    // Place mines
    let minesPlaced = 0
    while (minesPlaced < mineCount) {
      const r = Math.floor(Math.random() * rows)
      const c = Math.floor(Math.random() * cols)
      if (!newGrid[r][c].isMine) {
        newGrid[r][c].isMine = true
        minesPlaced++
      }
    }

    // Calculate neighbor mines
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (!newGrid[r][c].isMine) {
          let count = 0
          for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
              const nr = r + dr
              const nc = c + dc
              if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && newGrid[nr][nc].isMine) {
                count++
              }
            }
          }
          newGrid[r][c].neighborMines = count
        }
      }
    }

    setGrid(newGrid)
    setGameOver(false)
    setGameWon(false)
    setMinesLeft(mineCount)
    setTimer(0)
    setGameStarted(false)
  }

  const revealCell = (r, c) => {
    const { rows, cols } = gridSize
    if (gameOver || gameWon || grid[r][c].isRevealed || grid[r][c].isFlagged) return

    if (!gameStarted) setGameStarted(true)

    const newGrid = [...grid.map(row => [...row])]
    
    if (newGrid[r][c].isMine) {
      // Game over
      for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
          if (newGrid[i][j].isMine) {
            newGrid[i][j].isRevealed = true
          }
        }
      }
      setGrid(newGrid)
      setGameOver(true)
      return
    }

    // Flood fill for empty cells
    const reveal = (row, col) => {
      if (row < 0 || row >= rows || col < 0 || col >= cols) return
      if (newGrid[row][col].isRevealed || newGrid[row][col].isFlagged || newGrid[row][col].isMine) return
      
      newGrid[row][col].isRevealed = true
      
      if (newGrid[row][col].neighborMines === 0) {
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            reveal(row + dr, col + dc)
          }
        }
      }
    }

    reveal(r, c)
    setGrid(newGrid)

    // Check win
    let revealedCount = 0
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        if (newGrid[i][j].isRevealed && !newGrid[i][j].isMine) revealedCount++
      }
    }
    if (revealedCount === rows * cols - mineCount) {
      setGameWon(true)
    }
  }

  const toggleFlag = (r, c, e) => {
    e.preventDefault()
    if (gameOver || gameWon || grid[r][c].isRevealed) return

    if (!gameStarted) setGameStarted(true)

    const newGrid = [...grid.map(row => [...row])]
    newGrid[r][c].isFlagged = !newGrid[r][c].isFlagged
    setGrid(newGrid)
    setMinesLeft(prev => newGrid[r][c].isFlagged ? prev - 1 : prev + 1)
  }

  const getCellContent = (cell) => {
    if (!cell.isRevealed) {
      return cell.isFlagged ? '🚩' : ''
    }
    if (cell.isMine) {
      return '💣'
    }
    return cell.neighborMines > 0 ? cell.neighborMines : ''
  }

  const getCellClass = (cell) => {
    let className = 'mine-cell'
    if (cell.isRevealed) {
      className += ' revealed'
      if (cell.isMine) {
        className += ' mine'
      } else if (cell.neighborMines > 0) {
        className += ` number-${cell.neighborMines}`
      }
    }
    return className
  }

  return (
    <div className="window-content-minesweeper" ref={containerRef}>
      <WindowBackground type="image" src="/resources/background.jpg" />
      <div className="mine-header">
        <div className="mine-counter">
          {String(minesLeft).padStart(3, '0')}
        </div>
        <button className="mine-reset" onClick={initGame}>
          {gameOver ? '😵' : gameWon ? '😎' : '🙂'}
        </button>
        <div className="mine-timer">
          {String(timer).padStart(3, '0')}
        </div>
      </div>

      <div className="mine-grid">
        {grid.map((row, r) => (
          <div key={r} className="mine-row">
            {row.map((cell, c) => (
              <button
                key={`${r}-${c}`}
                className={getCellClass(cell)}
                onClick={() => revealCell(r, c)}
                onContextMenu={(e) => toggleFlag(r, c, e)}
              >
                {getCellContent(cell)}
              </button>
            ))}
          </div>
        ))}
      </div>

      {gameWon && (
        <div className="mine-message">
          🎉 You won in {timer} seconds! Grid: {gridSize.rows}×{gridSize.cols}
        </div>
      )}

      <div className="mine-instructions">
        💡 Left-click to reveal • Right-click to flag • Numbers = nearby mines
      </div>
    </div>
  )
}

export default MinesweeperWindow

