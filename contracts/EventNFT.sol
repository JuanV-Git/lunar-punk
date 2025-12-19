// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title EventNFT
 * @dev NFT que representa entradas para eventos de música electrónica
 * Cada NFT contiene información sobre el evento y puede ser usado para confirmar asistencia
 */
contract EventNFT is ERC721, ERC721URIStorage, Ownable {
    uint256 private _tokenIdCounter;
    
    // Mapeo de tokenId a información del evento
    mapping(uint256 => TicketInfo) public ticketInfo;
    
    // Mapeo de usuario a eventos (para verificar si tiene entrada)
    mapping(address => mapping(uint256 => bool)) public userTickets;
    
    // Mapeo de usuario a eventos donde ya reclamó recompensa
    mapping(address => mapping(uint256 => bool)) public claimedRewards;
    
    // Dirección del contrato de eventos (puede mintear NFTs)
    address public eventContract;
    
    struct TicketInfo {
        uint256 eventId;
        string eventName;
        uint256 eventDate;
        string imageURI;
    }
    
    event TicketMinted(
        uint256 indexed tokenId,
        address indexed to,
        uint256 indexed eventId
    );
    
    constructor() ERC721("Lunar Punk Event Ticket", "LPET") Ownable(msg.sender) {}
    
    /**
     * @dev Establece la dirección del contrato de eventos
     */
    function setEventContract(address _eventContract) external onlyOwner {
        eventContract = _eventContract;
    }
    
    /**
     * @dev Mintea un NFT de entrada para un evento
     * Solo el contrato de eventos puede llamar esta función
     */
    function mintTicket(
        address to,
        uint256 eventId,
        string memory eventName,
        uint256 eventDate,
        string memory imageURI
    ) external returns (uint256) {
        require(
            msg.sender == eventContract,
            "EventNFT: Solo el contrato de eventos puede mintear"
        );
        
        uint256 tokenId = _tokenIdCounter;
        _tokenIdCounter++;
        
        ticketInfo[tokenId] = TicketInfo({
            eventId: eventId,
            eventName: eventName,
            eventDate: eventDate,
            imageURI: imageURI
        });
        
        userTickets[to][eventId] = true;
        
        _safeMint(to, tokenId);
        _setTokenURI(tokenId, imageURI);
        
        emit TicketMinted(tokenId, to, eventId);
        
        return tokenId;
    }
    
    /**
     * @dev Verifica si un usuario tiene una entrada para un evento
     */
    function hasTicket(address user, uint256 eventId) external view returns (bool) {
        return userTickets[user][eventId];
    }
    
    /**
     * @dev Verifica si un usuario ya reclamó la recompensa para un evento
     */
    function hasClaimedReward(address user, uint256 eventId) external view returns (bool) {
        return claimedRewards[user][eventId];
    }
    
    /**
     * @dev Marca que un usuario reclamó la recompensa
     * Solo el contrato de eventos puede llamar esta función
     */
    function markRewardClaimed(address user, uint256 eventId) external {
        require(
            msg.sender == eventContract,
            "EventNFT: Solo el contrato de eventos puede marcar recompensas"
        );
        claimedRewards[user][eventId] = true;
    }
    
    /**
     * @dev Obtiene la información de un ticket
     */
    function getTicketInfo(uint256 tokenId) external view returns (TicketInfo memory) {
        return ticketInfo[tokenId];
    }
    
    /**
     * @dev Obtiene todos los tokens de un usuario
     */
    function getUserTickets(address user) external view returns (uint256[] memory) {
        uint256 balance = balanceOf(user);
        uint256[] memory tokens = new uint256[](balance);
        uint256 index = 0;
        
        // Nota: Esta función es ineficiente para grandes cantidades de tokens
        // En producción, se debería usar un mapeo adicional para rastrear tokens por usuario
        for (uint256 i = 0; i < _tokenIdCounter; i++) {
            if (_ownerOf(i) == user) {
                tokens[index] = i;
                index++;
            }
        }
        
        return tokens;
    }
    
    // Override required functions
    function tokenURI(uint256 tokenId)
        public
        view
        override(ERC721, ERC721URIStorage)
        returns (string memory)
    {
        return super.tokenURI(tokenId);
    }
    
    function supportsInterface(bytes4 interfaceId)
        public
        view
        override(ERC721, ERC721URIStorage)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }
}

