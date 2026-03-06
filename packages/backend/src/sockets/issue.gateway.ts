import { WebSocketGateway, SubscribeMessage, MessageBody, ConnectedSocket, OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Socket } from 'socket.io';
import { SOCKET_EVENTS } from '@pro-platform/common';

@WebSocketGateway({
  cors: {
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
    credentials: true,
  },
})
export class IssueGateway implements OnGatewayConnection, OnGatewayDisconnect {
  handleConnection(client: Socket) {
    console.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    console.log(`Client disconnected: ${client.id}`);
  }

  @SubscribeMessage(SOCKET_EVENTS.ISSUE_UPDATED)
  async handleIssueUpdated(@MessageBody() data: any, @ConnectedSocket() client: Socket) {
    // Broadcast to all connected clients
    client.broadcast.emit(SOCKET_EVENTS.ISSUE_UPDATED, data);
  }

  @SubscribeMessage(SOCKET_EVENTS.ISSUE_STATUS_CHANGED)
  async handleStatusChanged(@MessageBody() data: any, @ConnectedSocket() client: Socket) {
    // Broadcast status change to all project members
    client.broadcast.emit(SOCKET_EVENTS.ISSUE_STATUS_CHANGED, data);
  }

  @SubscribeMessage(SOCKET_EVENTS.COMMENT_ADDED)
  async handleCommentAdded(@MessageBody() data: any, @ConnectedSocket() client: Socket) {
    // Broadcast new comment to all project members
    client.broadcast.emit(SOCKET_EVENTS.COMMENT_ADDED, data);
  }

  @SubscribeMessage(SOCKET_EVENTS.USER_TYPING)
  async handleUserTyping(@MessageBody() data: any, @ConnectedSocket() client: Socket) {
    // Broadcast typing status to issue viewers
    client.broadcast.emit(SOCKET_EVENTS.USER_TYPING, data);
  }
}
