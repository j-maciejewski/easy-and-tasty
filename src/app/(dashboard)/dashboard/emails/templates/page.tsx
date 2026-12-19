"use client";

import { LoaderCircle } from "lucide-react";
import { toast } from "sonner";

import { PageHeader, TabsCardSkeleton } from "@/components/dashboard";
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui";
import { api } from "@/trpc/react";

export default function () {
  const { data: templates, isLoading } =
    api.authorized.email.getTemplates.useQuery();
  const sendTest = api.authorized.email.sendTest.useMutation({
    onSuccess: ({ to }) => toast.success(`Test email sent to ${to}.`),
    onError: (error) => toast.error(error.message),
  });

  return (
    <>
      <PageHeader
        title="Email templates"
        description="Account emails as recipients see them."
      />
      {isLoading || !templates ? (
        <TabsCardSkeleton />
      ) : (
        <Tabs defaultValue={templates[0]?.id}>
          <TabsList className="h-10 p-1">
            {templates.map((template) => (
              <TabsTrigger
                key={template.id}
                value={template.id}
                className="data-[state=active]:bg-card px-4"
              >
                {template.label}
              </TabsTrigger>
            ))}
          </TabsList>
          {templates.map((template) => (
            <TabsContent key={template.id} value={template.id} className="mt-2">
              <Card>
                <CardHeader className="flex flex-row items-start justify-between gap-4">
                  <div>
                    <CardTitle>{template.subject}</CardTitle>
                    <CardDescription>
                      Preview with a dummy token. Links won't work.
                    </CardDescription>
                  </div>
                  <Button
                    size="sm"
                    disabled={sendTest.isPending}
                    onClick={() => sendTest.mutate(template.id)}
                  >
                    {sendTest.isPending && (
                      <LoaderCircle className="animate-spin" />
                    )}
                    Send test to me
                  </Button>
                </CardHeader>
                <CardContent className="grid gap-4 lg:grid-cols-2">
                  <iframe
                    title={`${template.label} HTML preview`}
                    sandbox=""
                    srcDoc={template.html}
                    className="h-80 w-full rounded-md border bg-white"
                  />
                  <pre className="bg-muted overflow-auto rounded-md p-4 text-sm whitespace-pre-wrap">
                    {template.text}
                  </pre>
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      )}
    </>
  );
}
