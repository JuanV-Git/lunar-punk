// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";

/**
 * @title LunarEnergyToken
 * @dev Token ERC20 que representa la energía lunar para eventos de música electrónica
 * Los usuarios pueden ganar energía lunar participando en eventos y usarla para comprar entradas
 */
contract LunarEnergyToken is ERC20, Ownable, ERC20Burnable {
    // Mapeo de direcciones a su última reclamación de energía lunar diaria
    mapping(address => uint256) public lastDailyClaim;
    
    // Cantidad de energía lunar que se puede reclamar diariamente
    uint256 public constant DAILY_ENERGY_AMOUNT = 100 * 10**18; // 100 tokens
    
    // Dirección del contrato de eventos (puede mintear tokens)
    address public eventContract;
    
    event DailyEnergyClaimed(address indexed user, uint256 amount);
    event EventContractUpdated(address indexed oldContract, address indexed newContract);
    
    constructor() ERC20("Lunar Energy", "LUNAR") Ownable(msg.sender) {
        // Mint inicial para el deployer
        _mint(msg.sender, 10000 * 10**18);
    }
    
    /**
     * @dev Permite a los usuarios reclamar energía lunar diaria
     * Solo se puede reclamar una vez por día
     */
    function claimDailyEnergy() external {
        require(
            block.timestamp >= lastDailyClaim[msg.sender] + 1 days,
            "LunarEnergyToken: Ya reclamaste tu energia hoy"
        );
        
        lastDailyClaim[msg.sender] = block.timestamp;
        _mint(msg.sender, DAILY_ENERGY_AMOUNT);
        
        emit DailyEnergyClaimed(msg.sender, DAILY_ENERGY_AMOUNT);
    }
    
    /**
     * @dev Establece la dirección del contrato de eventos
     * Solo el owner puede llamar esta función
     */
    function setEventContract(address _eventContract) external onlyOwner {
        address oldContract = eventContract;
        eventContract = _eventContract;
        emit EventContractUpdated(oldContract, _eventContract);
    }
    
    /**
     * @dev Función para que el contrato de eventos pueda mintear tokens
     * Solo el contrato de eventos puede llamar esta función
     */
    function mintForEvent(address to, uint256 amount) external {
        require(
            msg.sender == eventContract,
            "LunarEnergyToken: Solo el contrato de eventos puede mintear"
        );
        _mint(to, amount);
    }
    
    /**
     * @dev Función para quemar tokens (usado cuando se compran entradas)
     */
    function burnForPurchase(address from, uint256 amount) external {
        require(
            msg.sender == eventContract,
            "LunarEnergyToken: Solo el contrato de eventos puede quemar"
        );
        _burn(from, amount);
    }
}

