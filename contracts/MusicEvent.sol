// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import "./LunarEnergyToken.sol";
import "./EventNFT.sol";

/**
 * @title MusicEvent
 * @dev Contrato para gestionar eventos de música electrónica
 * Los usuarios pueden crear eventos, comprar entradas con energía lunar y ganar energía por asistir
 */
contract MusicEvent is Ownable, ReentrancyGuard {
    LunarEnergyToken public lunarEnergyToken;
    EventNFT public eventNFT;
    
    struct Event {
        uint256 id;
        string name;
        string description;
        address organizer;
        uint256 date;
        uint256 price; // Precio en energía lunar
        uint256 maxTickets;
        uint256 ticketsSold;
        bool active;
        string imageURI;
        string location;
    }
    
    // Mapeo de ID de evento a Event
    mapping(uint256 => Event) public events;
    
    // Mapeo de usuario a eventos a los que asistió
    mapping(address => uint256[]) public userEvents;
    
    // Mapeo de evento a usuarios que compraron entradas
    mapping(uint256 => address[]) public eventAttendees;
    
    // Contador de eventos
    uint256 public eventCount;
    
    // Recompensa de energía lunar por asistir a un evento
    uint256 public constant ATTENDANCE_REWARD = 500 * 10**18; // 500 tokens
    
    event EventCreated(
        uint256 indexed eventId,
        string name,
        address indexed organizer,
        uint256 date
    );
    
    event TicketPurchased(
        uint256 indexed eventId,
        address indexed buyer,
        uint256 tokenId
    );
    
    event AttendanceConfirmed(
        uint256 indexed eventId,
        address indexed attendee,
        uint256 reward
    );
    
    constructor(address _lunarEnergyToken, address _eventNFT) Ownable(msg.sender) {
        lunarEnergyToken = LunarEnergyToken(_lunarEnergyToken);
        eventNFT = EventNFT(_eventNFT);
    }
    
    /**
     * @dev Crea un nuevo evento de música electrónica
     */
    function createEvent(
        string memory _name,
        string memory _description,
        uint256 _date,
        uint256 _price,
        uint256 _maxTickets,
        string memory _imageURI,
        string memory _location
    ) external returns (uint256) {
        require(_date > block.timestamp, "MusicEvent: La fecha debe ser en el futuro");
        require(_maxTickets > 0, "MusicEvent: Debe haber al menos un ticket");
        require(_price > 0, "MusicEvent: El precio debe ser mayor a 0");
        
        eventCount++;
        
        events[eventCount] = Event({
            id: eventCount,
            name: _name,
            description: _description,
            organizer: msg.sender,
            date: _date,
            price: _price,
            maxTickets: _maxTickets,
            ticketsSold: 0,
            active: true,
            imageURI: _imageURI,
            location: _location
        });
        
        emit EventCreated(eventCount, _name, msg.sender, _date);
        return eventCount;
    }
    
    /**
     * @dev Compra una entrada para un evento usando energía lunar
     */
    function purchaseTicket(uint256 _eventId) external nonReentrant {
        Event storage eventData = events[_eventId];
        
        require(eventData.active, "MusicEvent: El evento no esta activo");
        require(
            eventData.ticketsSold < eventData.maxTickets,
            "MusicEvent: No hay tickets disponibles"
        );
        require(
            block.timestamp < eventData.date,
            "MusicEvent: El evento ya paso"
        );
        
        // Verificar que el usuario tiene suficiente energía lunar
        require(
            lunarEnergyToken.balanceOf(msg.sender) >= eventData.price,
            "MusicEvent: No tienes suficiente energia lunar"
        );
        
        // Quemar la energía lunar
        lunarEnergyToken.burnForPurchase(msg.sender, eventData.price);
        
        // Incrementar contador de tickets vendidos
        eventData.ticketsSold++;
        
        // Agregar usuario a la lista de asistentes
        eventAttendees[_eventId].push(msg.sender);
        userEvents[msg.sender].push(_eventId);
        
        // Mint NFT de entrada
        uint256 tokenId = eventNFT.mintTicket(
            msg.sender,
            _eventId,
            eventData.name,
            eventData.date,
            eventData.imageURI
        );
        
        emit TicketPurchased(_eventId, msg.sender, tokenId);
    }
    
    /**
     * @dev Confirma la asistencia a un evento y otorga recompensa de energía lunar
     * Solo se puede llamar después de la fecha del evento
     */
    function confirmAttendance(uint256 _eventId) external {
        Event storage eventData = events[_eventId];
        
        require(
            block.timestamp >= eventData.date,
            "MusicEvent: El evento aun no ha ocurrido"
        );
        
        // Verificar que el usuario tiene un NFT de este evento
        require(
            eventNFT.hasTicket(msg.sender, _eventId),
            "MusicEvent: No tienes una entrada para este evento"
        );
        
        // Verificar que no ha reclamado la recompensa antes
        require(
            !eventNFT.hasClaimedReward(msg.sender, _eventId),
            "MusicEvent: Ya reclamaste la recompensa"
        );
        
        // Marcar como reclamado
        eventNFT.markRewardClaimed(msg.sender, _eventId);
        
        // Otorgar recompensa de energía lunar
        lunarEnergyToken.mintForEvent(msg.sender, ATTENDANCE_REWARD);
        
        emit AttendanceConfirmed(_eventId, msg.sender, ATTENDANCE_REWARD);
    }
    
    /**
     * @dev Obtiene la información de un evento
     */
    function getEvent(uint256 _eventId) external view returns (Event memory) {
        return events[_eventId];
    }
    
    /**
     * @dev Obtiene todos los eventos activos
     */
    function getActiveEvents() external view returns (Event[] memory) {
        Event[] memory activeEvents = new Event[](eventCount);
        uint256 count = 0;
        
        for (uint256 i = 1; i <= eventCount; i++) {
            if (events[i].active && block.timestamp < events[i].date) {
                activeEvents[count] = events[i];
                count++;
            }
        }
        
        // Redimensionar array
        Event[] memory result = new Event[](count);
        for (uint256 i = 0; i < count; i++) {
            result[i] = activeEvents[i];
        }
        
        return result;
    }
    
    /**
     * @dev Obtiene los eventos de un usuario
     */
    function getUserEvents(address _user) external view returns (uint256[] memory) {
        return userEvents[_user];
    }
}

