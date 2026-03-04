import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class OllamaService {
  constructor(private readonly httpService: HttpService) {}

//   async generate(prompt: string): Promise<string> {
//     try {
//       const response = await firstValueFrom(
//         this.httpService.post(
//           'http://localhost:11434/api/generate',
//           {
//             model: 'llama3',
//             // prompt:`${prompt} and please provide thoery only no diagram please`,
//             prompt: `
//                 Generate structured academic content about: ${prompt}

//                 Return STRICTLY valid JSON only.
//                 Do NOT include markdown.
//                 Do NOT include explanation outside JSON.

//                 Use this exact format:

//                 {
//                 "description": "Detailed explanation of the topic",
//                 "objectives": [
//                     "Objective 1",
//                     "Objective 2",
//                     "Objective 3"
//                 ],
//                 "conclusion": "Clear summary paragraph",
//                 "references": [
//                     "Reference URL 1",
//                     "Reference URL 2"
//                 ]
//                 }

//                 Instructions for references:
//                 - Include ONLY official documentation URLs.
//                 - Do NOT invent links.
//                 - If official documentation exists, include its main documentation homepage URL.
//                 - If no official documentation exists, return an empty array.
//                 - Do NOT include blogs, Medium, or random websites.

//                 Provide theory only. No diagrams.
                
//                 `,
//             stream: false,
//             options: {
//               num_predict: 800, // limit output size
//             },
//           },
//           {
//             timeout: 180000, // 30 sec timeout
//           },
//         ),
//       );

//       return response.data.response;
//     } catch (error: any) {
//       console.error('Ollama generation failed:', error?.message);
//       throw new HttpException(
//         'AI generation failed',
//         HttpStatus.INTERNAL_SERVER_ERROR,
//       );
//     }
//   }


async generate(prompt: string): Promise<any> {
  try {
    const response = await firstValueFrom(
      this.httpService.post(
        'http://localhost:11434/api/generate',
        {
          model: 'llama3',
          prompt: `
            Generate structured academic content about: ${prompt}

            Return STRICTLY valid JSON only.
            Do NOT include markdown.
            Do NOT include explanation outside JSON.

            Use this exact format:

            {
            "description": "",
            "objectives": [],
            "conclusion": "",
            "references": []
            }

            Instructions:
            - Provide theory only.
            - No diagrams.
            - References must be official documentation URLs only.
            - If none exist, return empty array.
            `,
          stream: false,
          options: {
            num_predict: 250,
          },
        },
        {
          timeout: 60000,
        },
      ),
    );

    const raw = response.data.response?.trim();

    if (!raw) {
      throw new Error('Empty response from model');
    }

    
    const cleaned = raw
      .replace(/```json/gi, '')
      .replace(/```/g, '')
      .trim();

    
    const firstBrace = cleaned.indexOf('{');
    const lastBrace = cleaned.lastIndexOf('}');

    if (firstBrace === -1 || lastBrace === -1) {
      throw new Error('No valid JSON structure found');
    }

    const jsonString = cleaned.substring(firstBrace, lastBrace + 1);

    const parsed = JSON.parse(jsonString);

    return parsed; 
  } catch (error: any) {
    console.error('Ollama generation failed:', error?.message);

    throw new HttpException(
      'AI generation failed',
      HttpStatus.INTERNAL_SERVER_ERROR,
    );
  }
}
}