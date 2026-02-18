from django.db.models import Count
from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from .models import Ticket
from .serializers import ClassifyRequestSerializer, TicketSerializer
from .utils import classify_ticket


class TicketViewSet(viewsets.ModelViewSet):
    """
    CRUD ViewSet for Tickets, plus custom stats and classify endpoints.
    """

    queryset = Ticket.objects.all()
    serializer_class = TicketSerializer

    # ── GET /api/tickets/stats/ ───────────────────────────────────
    @action(detail=False, methods=["get"])
    def stats(self, request):
        """
        Return ticket counts grouped by priority and category.
        Uses DB-level aggregation only — no Python loops.
        """
        priority_stats = list(
            Ticket.objects.values("priority").annotate(count=Count("id")).order_by("priority")
        )
        category_stats = list(
            Ticket.objects.values("category").annotate(count=Count("id")).order_by("category")
        )
        total = Ticket.objects.aggregate(total=Count("id"))["total"]

        return Response(
            {
                "total": total,
                "by_priority": priority_stats,
                "by_category": category_stats,
            }
        )

    # ── POST /api/tickets/classify/ ──────────────────────────────
    @action(detail=False, methods=["post"])
    def classify(self, request):
        """
        Accept a description and return a suggested category and priority
        using the classify_ticket utility.
        """
        serializer = ClassifyRequestSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        result = classify_ticket(serializer.validated_data["description"])
        return Response(result)
