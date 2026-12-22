import dataset from '@/public/research/mb-xm-001/v1.1/dataset.json'

export function GET() {
  return Response.json(dataset)
}
